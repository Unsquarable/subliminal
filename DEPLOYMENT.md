# Deployment Guide

This guide covers deploying the `subliminal-eye` application using Docker and Kubernetes.

## Docker Deployment

### Build and Run with Docker Compose

The easiest way to deploy is using Docker Compose:

```bash
docker-compose up -d
```

This will:

- Build the application from source
- Create an optimized production build
- Serve it via nginx on port 8080

Access the application at: `http://localhost:8080`

### Manual Docker Build

```bash
# Build the image
docker build -t subliminal-eye:latest .

# Run the container
docker run -d -p 8080:80 --name subliminal-eye subliminal-eye:latest
```

### Stop and Remove

```bash
# Using docker-compose
docker-compose down

# Manual
docker stop subliminal-eye
docker rm subliminal-eye
```

## Kubernetes Deployment

### Prerequisites

- Kubernetes cluster (local or cloud)
- kubectl configured

### Deploy to Kubernetes

```bash
# Apply the deployment
kubectl apply -f k8s/deployment.yaml

# Apply the service
kubectl apply -f k8s/service.yaml
```

### Check Status

```bash
# Check pods
kubectl get pods -l app=subliminal-eye

# Check service
kubectl get service subliminal-eye-service

# View logs
kubectl logs -l app=subliminal-eye --tail=50
```

### Access the Application

```bash
# Get the external IP (LoadBalancer)
kubectl get service subliminal-eye-service

# Or port-forward for local testing
kubectl port-forward service/subliminal-eye-service 8080:80
```

Then access at: `http://localhost:8080`

### Scaling

```bash
# Scale up
kubectl scale deployment subliminal-eye --replicas=3

# Scale down
kubectl scale deployment subliminal-eye --replicas=1
```

### Update the Application

```bash
# Rebuild the image
docker build -t subliminal-eye:latest .

# Tag for your registry (if using remote cluster)
docker tag subliminal-eye:latest your-registry/subliminal-eye:v0.2.0

# Push to registry
docker push your-registry/subliminal-eye:v0.2.0

# Update deployment
kubectl set image deployment/subliminal-eye subliminal-eye=your-registry/subliminal-eye:v0.2.0

# Or just reapply
kubectl apply -f k8s/deployment.yaml
```

### Cleanup

```bash
kubectl delete -f k8s/service.yaml
kubectl delete -f k8s/deployment.yaml
```

## Configuration

### Resource Limits

Default resource configuration (k8s/deployment.yaml):

- **Requests**: 100m CPU, 128Mi memory
- **Limits**: 500m CPU, 256Mi memory

Adjust based on your usage patterns.

### Environment Variables

Set in docker-compose.yml or k8s/deployment.yaml:

- `NODE_ENV=production` (default)

### Nginx Configuration

The default nginx configuration serves static files from `/usr/share/nginx/html`. To customize:

1. Create `nginx.conf`
2. Uncomment the COPY line in `Dockerfile`
3. Rebuild the image

## Production Considerations

### Security

- Use HTTPS (add TLS certificates)
- Implement rate limiting
- Add authentication if needed

### Performance

- Enable gzip compression
- Add CDN for static assets
- Use HTTP/2

### Monitoring

- Add health check endpoints
- Integrate with logging system
- Set up metrics collection

## Troubleshooting

### Container won't start

```bash
docker logs subliminal-eye
```

### Kubernetes pod issues

```bash
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

### Port already in use

```bash
# Change port in docker-compose.yml
ports:
  - "3000:80"  # Use 3000 instead of 8080
```
