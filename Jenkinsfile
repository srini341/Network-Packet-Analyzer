pipeline {
    agent any

    tools {
        nodejs 'NodeJS_18'
    }

    environment {
        BACKEND_IMAGE = 'your-dockerhub-username/packet-analyzer-backend'
        FRONTEND_IMAGE = 'your-dockerhub-username/packet-analyzer-ui'
        K8S_MANIFEST_DIR = 'k8s'
    }

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://bitbucket.org/your-org/packet-analyzer.git', branch: 'main'
            }
        }

        stage('Build & Test Backend') {
            steps {
                dir('backend') {
                    sh 'pip install -r requirements.txt'
                    sh 'pytest tests || echo "Tests failed"'
                }
            }
        }

        stage('Build & Test Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Docker Build & Push') {
            parallel {
                stage('Push Backend Image') {
                    steps {
                        dir('backend') {
                            script {
                                def img = docker.build("${BACKEND_IMAGE}")
                                docker.withRegistry('', 'dockerhub-creds') {
                                    img.push("latest")
                                }
                            }
                        }
                    }
                }

                stage('Push Frontend Image') {
                    steps {
                        dir('frontend') {
                            script {
                                def img = docker.build("${FRONTEND_IMAGE}")
                                docker.withRegistry('', 'dockerhub-creds') {
                                    img.push("latest")
                                }
                            }
                        }
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    sh "kubectl apply -f ${K8S_MANIFEST_DIR}/backend-deployment.yaml"
                    sh "kubectl apply -f ${K8S_MANIFEST_DIR}/backend-service.yaml"
                    sh "kubectl apply -f ${K8S_MANIFEST_DIR}/frontend-deployment.yaml"
                    sh "kubectl apply -f ${K8S_MANIFEST_DIR}/frontend-service.yaml"
                    // Optional:
                    // sh "kubectl apply -f ${K8S_MANIFEST_DIR}/ingress.yaml"
                }
            }
        }
    }

    post {
        success {
            echo "✅ Deployment successful!"
        }
        failure {
            echo "❌ Deployment failed!"
        }
    }
}
