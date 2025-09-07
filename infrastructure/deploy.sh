#!/bin/bash

# Supply Chain Intelligence Platform - Infrastructure Deployment Script
# This script demonstrates AWS CloudFormation deployment automation

set -e

# Configuration
STACK_NAME="supply-chain-platform"
TEMPLATE_FILE="infrastructure.yaml"
REGION="us-east-1"
ENVIRONMENT="dev"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if AWS CLI is configured
check_aws_config() {
    print_status "Checking AWS CLI configuration..."
    
    if ! command -v aws &> /dev/null; then
        print_error "AWS CLI is not installed. Please install it first."
        exit 1
    fi
    
    if ! aws sts get-caller-identity &> /dev/null; then
        print_error "AWS CLI is not configured. Please run 'aws configure' first."
        exit 1
    fi
    
    print_status "AWS CLI is properly configured."
}

# Function to validate CloudFormation template
validate_template() {
    print_status "Validating CloudFormation template..."
    
    if aws cloudformation validate-template --template-body file://$TEMPLATE_FILE --region $REGION > /dev/null; then
        print_status "Template validation successful."
    else
        print_error "Template validation failed."
        exit 1
    fi
}

# Function to check if stack exists
stack_exists() {
    aws cloudformation describe-stacks --stack-name $STACK_NAME --region $REGION &> /dev/null
}

# Function to deploy stack
deploy_stack() {
    print_status "Deploying CloudFormation stack: $STACK_NAME"
    
    # Generate a random password for the database
    DB_PASSWORD=$(openssl rand -base64 12 | tr -d "=+/" | cut -c1-12)
    
    if stack_exists; then
        print_status "Stack exists. Updating..."
        aws cloudformation update-stack \
            --stack-name $STACK_NAME \
            --template-body file://$TEMPLATE_FILE \
            --parameters ParameterKey=Environment,ParameterValue=$ENVIRONMENT \
                        ParameterKey=DBPassword,ParameterValue=$DB_PASSWORD \
            --capabilities CAPABILITY_IAM \
            --region $REGION
        
        print_status "Waiting for stack update to complete..."
        aws cloudformation wait stack-update-complete --stack-name $STACK_NAME --region $REGION
    else
        print_status "Stack does not exist. Creating..."
        aws cloudformation create-stack \
            --stack-name $STACK_NAME \
            --template-body file://$TEMPLATE_FILE \
            --parameters ParameterKey=Environment,ParameterValue=$ENVIRONMENT \
                        ParameterKey=DBPassword,ParameterValue=$DB_PASSWORD \
            --capabilities CAPABILITY_IAM \
            --region $REGION
        
        print_status "Waiting for stack creation to complete..."
        aws cloudformation wait stack-create-complete --stack-name $STACK_NAME --region $REGION
    fi
    
    print_status "Stack deployment completed successfully!"
    
    # Store the database password securely
    echo "Database Password: $DB_PASSWORD" > .env.local
    print_warning "Database password saved to .env.local - keep this secure!"
}

# Function to get stack outputs
get_outputs() {
    print_status "Retrieving stack outputs..."
    
    aws cloudformation describe-stacks \
        --stack-name $STACK_NAME \
        --region $REGION \
        --query 'Stacks[0].Outputs[*].[OutputKey,OutputValue]' \
        --output table
}

# Function to delete stack (for cleanup)
delete_stack() {
    print_warning "This will delete the entire infrastructure stack. Are you sure? (y/N)"
    read -r response
    
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_status "Deleting stack: $STACK_NAME"
        aws cloudformation delete-stack --stack-name $STACK_NAME --region $REGION
        
        print_status "Waiting for stack deletion to complete..."
        aws cloudformation wait stack-delete-complete --stack-name $STACK_NAME --region $REGION
        
        print_status "Stack deleted successfully!"
    else
        print_status "Stack deletion cancelled."
    fi
}

# Main execution
main() {
    case "${1:-deploy}" in
        "deploy")
            check_aws_config
            validate_template
            deploy_stack
            get_outputs
            ;;
        "outputs")
            get_outputs
            ;;
        "delete")
            delete_stack
            ;;
        "validate")
            validate_template
            ;;
        *)
            echo "Usage: $0 {deploy|outputs|delete|validate}"
            echo ""
            echo "Commands:"
            echo "  deploy   - Deploy the infrastructure stack (default)"
            echo "  outputs  - Show stack outputs"
            echo "  delete   - Delete the infrastructure stack"
            echo "  validate - Validate the CloudFormation template"
            exit 1
            ;;
    esac
}

# Run main function with all arguments
main "$@"
