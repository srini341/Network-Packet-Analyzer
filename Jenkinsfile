pipeline {
    agent any

    environment {
        AWS_REGION     = "us-east-1"
        ECR_REGISTRY   = "387296555306.dkr.ecr.us-east-1.amazonaws.com/networkpacketanalyzer"
        FRONTEND_IMAGE = "Network-Packet-Analyzer-backend-service"
        BACKEND_IMAGE  = "Network-Packet-Analyzer-frontend-service"
        AWS_CREDENTIALS = 'aws-credentials-id'   // Jenkins credentials ID for AWS
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'testing', url: 'https://github.com/srini341/Network-Packet-Analyzer.git'
            }
        }
        stage('Setup Node') {
          steps {
            sh '''
                  export NVM_DIR="$HOME/.nvm"
                  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
                  nvm install 20
                  nvm use 20
                  export PATH="$NVM_DIR/versions/node/v20.*/bin:$PATH"
                  node -v
                  npm -v
            '''
          }
        }
        stage('Build Frontend') {
            steps {
                dir('frontend/packet-analyzer') {
                    sh 'ls -ltr'
                    sh 'npm install'
                    sh 'npm run build'
                    sh 'docker build -t $ECR_REGISTRY/$FRONTEND_IMAGE:latest .'
                }
            }
        }

        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'mvn clean package -DskipTests'
                    sh 'docker build -t $ECR_REGISTRY/$BACKEND_IMAGE:latest .'
                }
            }
        }

        stage('Push Images to ECR') {
            steps {
                withAWS(region: "${AWS_REGION}", credentials: "${AWS_CREDENTIALS}") {
                    script {
                        sh '''
                            aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $ECR_REGISTRY
                            docker push $ECR_REGISTRY/$FRONTEND_IMAGE:latest
                            docker push $ECR_REGISTRY/$BACKEND_IMAGE:latest
                        '''
                    }
                }
            }
        }
    }
}

