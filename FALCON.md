This Readme file provides an overview of the FALCON project, its TECHNOLOGIES, and how i'm planning to Build it.

| Technology               | Usage                                |
| ------------------------ | ------------------------------------ |
| Spring Boot              | Authentication Service, User Service |
| Node.js                  | File Processing Service              |
| React                    | Admin Dashboard                      |
| Next.js                  | User-facing application              |
| SQL (PostgreSQL/MySQL)   | User accounts, metadata              |
| NoSQL (MongoDB/DynamoDB) | Activity logs, notifications         |
| Docker                   | Containerize every service           |
| Docker Compose           | Local development                    |
| GitHub Actions           | CI/CD                                |
| Kubernetes               | Production orchestration             |
| Terraform                | Create AWS infrastructure            |
| Ansible                  | Server configuration/deployment      |
| AWS S3                   | Store uploaded files                 |
| AWS RDS                  | Main relational database             |
| DynamoDB                 | Audit logs/activity feeds            |


Architecture

                   Internet
                        |
                 AWS Load Balancer
                        |
              -------------------
              |                 |
          Next.js UI       React Admin
              |
         API Gateway
              |
--------------------------------------------------
|                    K8s Cluster                  |
|                                                 |
|  Spring Auth Service                            |
|  Spring User Service                            |
|  Node File Service                              |
|  Notification Service                           |
|                                                 |
--------------------------------------------------
         |                 |              |
       RDS               S3         DynamoDB



# **Microservices**
1. Auth Service (Spring Boot)

## Responsibilities:

Signup
Login
JWT
Refresh Token
Roles

##### Tables:

users
roles
permissions

2. User Service (Spring Boot)

## Responsibilities:

Profile
Folder management
Sharing files

#### Tables:

folders
shared_files
user_profiles

3. File Service (Node.js)

## Responsibilities:

Upload file
Download file
Delete file
Generate presigned URLs

#### Store files in:

AWS S3

4. Notification/Activity Service

## Store:

User activity
Login history
Downloads
Audit trails

#### Use:

DynamoDB

#### Example: json

{
"userId":"123",
"action":"UPLOAD",
"file":"resume.pdf",
"timestamp":"2026-06-28"
}

# **Frontend**
## Next.js

#### User portal:

Dashboard
My Files
Shared Files
Profile
Settings

## React

#### Admin Portal:

Analytics
User Management
Logs
Storage Usage
Monitoring

#### Docker Structure
/docker-compose.yml

/auth-service
/user-service
/file-service
/frontend
/admin

## Run locally:

docker compose up

# **Kubernetes**

#### Create:

Deployments
Services
Ingress
ConfigMaps
Secrets
Horizontal Pod Autoscaler

#### Example:

auth-deployment.yaml
user-deployment.yaml
file-deployment.yaml

# **Terraform on AWS**

### Provision:

VPC
Subnets
Security Groups
EC2
EKS Cluster
RDS
S3
DynamoDB
IAM Roles
Load Balancer

### Folder:

terraform/
├── vpc.tf
├── eks.tf
├── rds.tf
├── s3.tf
├── dynamodb.tf
├── iam.tf


# **Ansible**

#### Use Ansible to:

Install Docker
Configure EC2
Configure Kubernetes nodes
Deploy applications

#### Example playbook:

- hosts: webservers
  tasks:
    - name: Install Docker
      apt:
      name: docker.io
      state: present




# **GitHub Actions CI/CD**

## Pipeline:

Code Push
↓
Run Tests
↓
Build JAR
↓
Build Docker Image
↓
Push to Docker Hub/ECR
↓
Terraform Apply
↓
Deploy to Kubernetes


# **My Plannig** 

## Development Phases
# Phase 1

Build locally.

React
Next.js
Spring Boot
Node.js
PostgreSQL
MongoDB
Docker Compose


# Phase 2

Add:

S3
RDS
DynamoDB

# Phase 3

Containerize.

Docker
GitHub Actions

# Phase 4

Infrastructure.

Terraform
Ansible
Kubernetes
AWS