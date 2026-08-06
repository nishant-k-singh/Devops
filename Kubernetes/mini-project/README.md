# Python Web App on Kubernetes (Minikube)

This mini-project demonstrates how to containerize a Python web application using **Docker** and deploy it to a **Kubernetes cluster running on Minikube**.

---

## Project Files

```
mini-project-python-app/
├── deployment.yaml
├── service.yaml
├── Dockerfile
├── requirements.txt
└── README.md
```

---

## Objective

* Build a Docker image for a Python web application.
* Push the image to Docker Hub.
* Deploy the application to Kubernetes using a Deployment.
* Expose the application using a Service.
* Access the application from the local machine using Minikube.

---

## Prerequisites

Make sure the following tools are installed:

* Docker Desktop
* Minikube
* kubectl
* Git

Verify installation:

```bash
docker --version
minikube version
kubectl version --client
git --version
```

---

## Step 1: Start Minikube

```bash
minikube start --driver=docker
```

Check cluster status:

```bash
minikube status
```

---

## Step 2: Build Docker Image

Navigate to the project directory and build the image:

```bash
docker build -t testdocker0334/python-sample-app-demo:v1 .
```

Verify the image:

```bash
docker images
```

---

## Step 3: Push Image to Docker Hub

Login to Docker Hub:

```bash
docker login
```

Push the image:

```bash
docker push testdocker0334/python-sample-app-demo:v1
```

---

## Step 4: Deploy Application to Kubernetes

Apply the Deployment manifest:

```bash
kubectl apply -f deployment.yaml
```

Verify pods:

```bash
kubectl get pods
```

Expected output:

```text
NAME                                 READY   STATUS    RESTARTS   AGE
sample-python-app-xxxxx              1/1     Running   0          1m
sample-python-app-yyyyy              1/1     Running   0          1m
```

---

## Step 5: Create Service

Apply the Service manifest:

```bash
kubectl apply -f service.yaml
```

Verify service:

```bash
kubectl get svc
```

---

## Step 6: Access the Application

Get the service URL:

```bash
minikube service my-app-service --url
```

Example output:

```text
http://127.0.0.1:62342
```

Open the URL in a browser or test using curl:

```bash
curl -L http://127.0.0.1:62342/demo
```

> **Note:** When using the Docker driver on Windows, keep the terminal running `minikube service --url` open while accessing the application.

---

## Troubleshooting

### Pods not starting

Check pod status:

```bash
kubectl get pods
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

### ImagePullBackOff

Ensure the image is pushed to Docker Hub and the image name in `deployment.yaml` is correct.

### Service not accessible

Use the URL returned by:

```bash
minikube service my-app-service --url
```

Do not use the Minikube IP directly when using the Docker driver on Windows.

---

## What I Learned

* Docker image creation
* Docker Hub image publishing
* Kubernetes Deployment
* Kubernetes Service (NodePort)
* Minikube networking on Windows
* Accessing services using `minikube service --url`
* Basic Kubernetes troubleshooting

---

## Cleanup

Delete the resources:

```bash
kubectl delete -f service.yaml
kubectl delete -f deployment.yaml
```

Stop Minikube:

```bash
minikube stop
```

---

## Author

**Nishant Singh**
