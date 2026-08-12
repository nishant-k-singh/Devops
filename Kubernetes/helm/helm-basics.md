\# Helm Basics with Minikube



These are my personal learning notes while practicing \*\*Helm with Minikube and Kubernetes on Windows\*\*. This file is prepared for direct upload to my GitHub repository.



\---



\## Folder Structure



```text

Devops/

└── Kubernetes/

&#x20;   └── helm/

&#x20;       └── helm-basics.md

```



Place this file inside the \*\*helm\*\* folder.



\---



\# What is Helm?



Helm is a \*\*package manager for Kubernetes\*\*. It helps install and manage Kubernetes applications using reusable packages called \*\*Helm Charts\*\*.



\### Benefits of Helm



\* Easier application deployment

\* Manages multiple Kubernetes resources together

\* Supports versioning

\* Simplifies upgrades and rollbacks

\* Reduces repeated YAML configuration



\---



\# Helm Terminology



| Term        | Meaning                                      |

| ----------- | -------------------------------------------- |

| Helm Client | Command-line tool used to interact with Helm |

| Chart       | Packaged Kubernetes application              |

| Release     | Installed instance of a chart in the cluster |

| Repository  | Storage location for Helm charts             |



\---



\# Installing Helm on Windows



I installed Helm using Chocolatey.



```powershell

choco install kubernetes-helm

```



Verify installation:



```powershell

helm version

```



\---



\# Minikube Setup



Start Minikube:



```powershell

minikube start

```



Check cluster nodes:



```powershell

kubectl get nodes

```



\---



\# What is Bitnami?



\*\*Bitnami\*\* provides ready-to-use and maintained Helm charts for many popular applications such as:



\* Prometheus

\* NGINX

\* MySQL

\* PostgreSQL

\* MongoDB

\* Redis



Official repository:



https://charts.bitnami.com/bitnami



I learned how to use Bitnami charts, but \*\*I have not yet learned how to create my own chart or repository\*\*.



\---



\# Add Bitnami Repository



```powershell

helm repo add bitnami https://charts.bitnami.com/bitnami

```



Update repository information:



```powershell

helm repo update

```



List configured repositories:



```powershell

helm repo list

```



\---



\# Search Charts



Search for Prometheus:



```powershell

helm search repo prometheus

```



This shows charts available from the added repositories.



\---



\# Install Prometheus from Bitnami



```powershell

helm install prometheus bitnami/prometheus

```



\### Command Breakdown



\* `prometheus` → Release name

\* `bitnami/prometheus` → Chart name



\---



\# Verify Installation



List Helm releases:



```powershell

helm list

```



Check release status:



```powershell

helm status prometheus

```



Check Kubernetes pods:



```powershell

kubectl get pods

```



Check services:



```powershell

kubectl get svc

```



\---



\# Delete Pods vs Uninstall Release



I learned that deleting a pod does \*\*not\*\* remove the Helm release.



Delete a pod:



```powershell

kubectl delete pod prometheus-server-xxxxx

```



The pod is recreated automatically because the Deployment still exists.



Remove the release completely:



```powershell

helm uninstall prometheus

```



\---



\# Reinstall the Release



```powershell

helm install prometheus bitnami/prometheus

```



\---



\# Understanding Release Names



List releases:



```powershell

helm list

```



Install with another release name:



```powershell

helm install prom-demo bitnami/prometheus

```



Useful commands:



```powershell

helm list -A

helm status prometheus

helm uninstall prometheus

helm upgrade prometheus bitnami/prometheus

```



\### Rule



\* \*\*install\*\* → use a new release name

\* \*\*upgrade\*\* → use an existing release name

\* \*\*uninstall\*\* → use an existing release name



\---



\# Troubleshooting Image Pull Errors



I encountered:



\* `ErrImagePull`

\* `ImagePullBackOff`



Describe the pod:



```powershell

kubectl describe pod prometheus-server-xxxxx

```



Observed error:



```text

manifest unknown: manifest not found

```



This means the image tag referenced by the chart was unavailable.



Reinstall with valid image tags:



```powershell

helm uninstall prometheus



helm repo update



helm install prometheus bitnami/prometheus ^

&#x20; --set server.image.tag=3.5.0-debian-12-r2 ^

&#x20; --set alertmanager.image.tag=0.28.1-debian-12-r14

```



Verify:



```powershell

kubectl get pods

```



\---



\# Commands Practiced



```powershell

helm version



helm repo add bitnami https://charts.bitnami.com/bitnami

helm repo update

helm repo list

helm search repo prometheus



helm install prometheus bitnami/prometheus

helm list

helm status prometheus

helm uninstall prometheus

helm upgrade prometheus bitnami/prometheus



kubectl get nodes

kubectl get pods

kubectl get svc

kubectl describe pod <pod-name>

kubectl delete pod <pod-name>



minikube start

```



\---



\# What I Have Learned



\* Helm basics

\* Installing Helm

\* Understanding Bitnami

\* Adding a Helm repository

\* Updating repositories

\* Searching charts

\* Installing charts

\* Understanding releases

\* Checking release status

\* Listing releases

\* Uninstalling releases

\* Reinstalling releases

\* Basic troubleshooting of image pull issues



\---



\# Not Yet Learned



\* Creating my own Helm chart

\* Packaging a chart

\* Creating a Helm repository

\* Hosting a Helm repository

\* Publishing charts to a repository



These topics will be learned later.



\---



\## Author



\*\*Nishant Singh\*\*



Learning notes created while practicing Helm with Minikube and Kubernetes on Windows.



