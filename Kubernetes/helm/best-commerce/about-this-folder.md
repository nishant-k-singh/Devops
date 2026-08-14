\# Best Commerce - Helm Learning Notes



\## Purpose



This folder contains my hands-on practice with \*\*Helm and Kubernetes\*\*.



I created two Helm charts:



\* `payments`

\* `shipping`



I used these charts to learn:



\* How to create a Helm chart

\* Helm chart structure

\* `Chart.yaml`

\* `values.yaml`

\* Helm templates

\* Installing charts

\* Upgrading charts

\* Removing charts

\* Packaging charts

\* Creating a Helm repository

\* Using `index.yaml`



\---



\# 1. What is Helm?



\*\*Helm is a package manager for Kubernetes.\*\*



It helps us manage Kubernetes YAML files more easily.



Instead of writing the same Kubernetes YAML again and again, Helm allows us to create a template and change values when required.



For example:



```yaml

image: nginx:latest

```



With Helm, we can write:



```yaml

image: {{ .Values.image.repository }}:{{ .Values.image.tag }}

```



And keep the actual values in `values.yaml`.



\---



\# 2. Creating a Helm Chart



To create a new chart:



```cmd

helm create payments

```



This creates a new folder called `payments`.



For the shipping service:



```cmd

helm create shipping

```



This creates:



```text

best-commerce/

├── payments/

└── shipping/

```



\---



\# 3. Helm Chart Structure



A chart normally contains:



```text

payments/

├── Chart.yaml

├── values.yaml

├── charts/

├── templates/

└── .helmignore

```



\### Chart.yaml



Contains information about the chart.



Example:



```yaml

apiVersion: v2

name: payments

version: 0.1.0

appVersion: "1.0"

```



\### values.yaml



Contains values that we want to use in our templates.



Example:



```yaml

image:

&#x20; repository: nginx

&#x20; tag: latest



appMessage: "Payments service"

```



\### templates/



Contains Kubernetes YAML files with Helm variables.



For example:



```yaml

image: {{ .Values.image.repository }}:{{ .Values.image.tag }}

```



\---



\# 4. `.Values`



`.Values` is used to get values from `values.yaml`.



If `values.yaml` contains:



```yaml

image:

&#x20; repository: nginx

&#x20; tag: latest

```



We can use:



```yaml

{{ .Values.image.repository }}

```



to get:



```text

nginx

```



And:



```yaml

{{ .Values.image.tag }}

```



to get:



```text

latest

```



\---



\# 5. `.Chart.Name`



`.Chart.Name` gives the name of the chart from `Chart.yaml`.



For example:



```yaml

name: payments

```



Then:



```yaml

{{ .Chart.Name }}

```



gives:



```text

payments

```



\---



\# 6. `.Release.Name`



`.Release.Name` gives the name of the Helm release.



For example:



```cmd

helm install payment-release payments

```



Here:



```text

Release Name = payment-release

Chart Name   = payments

```



So:



```yaml

{{ .Release.Name }}

```



gives:



```text

payment-release

```



\---



\# 7. Helm Lint



Command:



```cmd

helm lint payments

```



Purpose:



Checks the Helm chart for basic errors.



For shipping:



```cmd

helm lint shipping

```



\---



\# 8. Helm Template



Command:



```cmd

helm template payments

```



Purpose:



Shows the Kubernetes YAML that Helm will generate.



It \*\*does not install anything\*\* into Kubernetes.



This is useful for checking whether the template is working correctly.



\---



\# 9. Helm Install



Command:



```cmd

helm install payments-release payments

```



Purpose:



Installs the `payments` chart into Kubernetes.



The format is:



```text

helm install <release-name> <chart-name>

```



Example:



```cmd

helm install shipping-release shipping

```



\---



\# 10. Check Installed Helm Releases



Command:



```cmd

helm list

```



Purpose:



Shows the Helm releases currently installed.



Example:



```text

NAME

payments-release

shipping-release

```



\---



\# 11. Check Release Status



Command:



```cmd

helm status payments-release

```



Purpose:



Shows the status of a particular Helm release.



\---



\# 12. Helm Upgrade



If we change our chart or values, we can update the existing release.



Command:



```cmd

helm upgrade payments-release payments

```



Purpose:



Updates the existing `payments-release`.



\---



\# 13. Helm Uninstall



Command:



```cmd

helm uninstall payments-release

```



Purpose:



Removes the Helm release from Kubernetes.



\---



\# 14. Helm Package



Command:



```cmd

helm package payments

```



Purpose:



Creates a compressed Helm chart file.



Example:



```text

payments-0.1.0.tgz

```



For shipping:



```cmd

helm package shipping

```



This creates:



```text

shipping-0.1.0.tgz

```



The `.tgz` file is the packaged version of the Helm chart.



\---



\# 15. Helm Repository



A Helm repository is used to store and share Helm charts.



A repository can contain packaged charts such as:



```text

payments-0.1.0.tgz

shipping-0.1.0.tgz

```



It also contains an `index.yaml` file.



\---



\# 16. Creating `index.yaml`



After creating the `.tgz` files, run:



```cmd

helm repo index .

```



This creates:



```text

index.yaml

```



The `index.yaml` file contains information about the packaged charts.



\---



\# 17. Current Project Structure



My current `best-commerce` folder contains:



```text

best-commerce/

├── index.yaml

├── payments/

├── payments-0.1.0.tgz

├── shipping/

└── shipping-0.1.0.tgz

```



\### `payments/`



Contains the source code of the payments Helm chart.



\### `shipping/`



Contains the source code of the shipping Helm chart.



\### `payments-0.1.0.tgz`



Packaged version of the payments chart.



\### `shipping-0.1.0.tgz`



Packaged version of the shipping chart.



\### `index.yaml`



Contains information about the charts in the Helm repository.



\---



\# 18. Important Helm Commands



\### Check Helm version



```cmd

helm version

```



\### Create a chart



```cmd

helm create <chart-name>

```



\### Check a chart



```cmd

helm lint <chart-name>

```



\### See generated Kubernetes YAML



```cmd

helm template <chart-name>

```



\### Install a chart



```cmd

helm install <release-name> <chart-name>

```



\### List releases



```cmd

helm list

```



\### Check release



```cmd

helm status <release-name>

```



\### Update a release



```cmd

helm upgrade <release-name> <chart-name>

```



\### Remove a release



```cmd

helm uninstall <release-name>

```



\### Package a chart



```cmd

helm package <chart-name>

```



\### Create repository index



```cmd

helm repo index .

```



\---



\# 19. Git Commands



I am also using Git to store my Helm learning work on GitHub.



\### Check changes



```cmd

git status

```



\### Add files



```cmd

git add .

```



\### Unstage files



```cmd

git restore --staged .

```



\### Commit changes



```cmd

git commit -m "Add Helm charts"

```



\### Push to GitHub



```cmd

git push

```



\---



\# 20. What I Learned



Through this project, I learned:



\* Helm is used to manage Kubernetes applications.

\* A Helm chart contains Kubernetes templates.

\* `Chart.yaml` contains chart information.

\* `values.yaml` contains configurable values.

\* `templates/` contains Kubernetes templates.

\* `.Values` gets values from `values.yaml`.

\* `.Chart.Name` gets the chart name.

\* `.Release.Name` gets the release name.

\* `helm install` installs a chart.

\* `helm upgrade` updates a release.

\* `helm uninstall` removes a release.

\* `helm lint` checks a chart.

\* `helm template` shows the generated Kubernetes YAML.

\* `helm package` creates a `.tgz` package.

\* `helm repo index .` creates `index.yaml`.



This `best-commerce` project is my hands-on practice for learning Helm with Kubernetes.



