# Carlitos Backend (scaffold)

## Local
cd backend
npm ci
npm start
# Visitar http://localhost:3000/api/hello

## Docker local
docker build -t carlitos-backend:local ./backend
docker run -p 3000:3000 carlitos-backend:local

## Deploy Kubernetes (requiere kubeconfig apuntando al cluster)
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/deployment-backend.yaml
kubectl apply -f k8s/service-backend.yaml
kubectl get pods -n carlitos-dev
