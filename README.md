# Self-Healing Infrastructure with Prometheus + Alertmanager + Nginx

This project demonstrates a self-healing infrastructure setup using Docker Compose.  
If Nginx goes down, Prometheus detects it, Alertmanager raises an alert, and automation tools (like Ansible) can be used to restart the service.

---

## Project Structure
```
.
├── index.html               # Demo frontend
├── script.js                # Service check simulation
├── style.css                # Styles for frontend
├── docker-compose.yml       # Container orchestration
├── nginx/
│   └── nginx.conf           # Nginx config
├── prometheus/
│   ├── prometheus.yml       # Prometheus config
│   └── rules.yml            # Alerting rules (Nginx down)
└── alertmanager/
    └── alertmanager.yml     # Alertmanager config
```

---

## How to Run

1. Clean old containers (optional):
   ```powershell
   docker stop $(docker ps -q) 2>$null; docker rm $(docker ps -a -q) 2>$null; docker rmi -f $(docker images -q) 2>$null; docker volume rm $(docker volume ls -q) 2>$null; docker network rm $(docker network ls -q) 2>$null
   ```

2. Start the stack:
   ```powershell
   docker-compose up -d
   ```

3. Check running containers:
   ```powershell
   docker ps
   ```

---

## Access Services

- Nginx: [http://localhost:8080](http://localhost:8080)  
- Nginx Exporter Metrics: [http://localhost:9113/metrics](http://localhost:9113/metrics)  
- Prometheus UI: [http://localhost:9090](http://localhost:9090)  
- Alertmanager UI: [http://localhost:9093](http://localhost:9093)  

---

## Testing Alerts
