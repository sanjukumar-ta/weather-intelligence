# Weather Intelligence Application

A modern, highly responsive Single-Page Application (SPA) built to fetch, process, and display meteorological data. Built natively using **React (TypeScript / Vite)** and **Tailwind CSS**, this dashboard connects directly to the public, unauthenticated **Open-Meteo Geocoding** and **Forecast APIs** to provide real-time weather metrics, 7-day visualizations, and activity planning recommendations.

---

## 🛠️ Environment Prerequisites Verification

Before launching the project runtime, ensure your environment configurations align with organizational guidelines by running these commands in your Ubuntu WSL terminal:

```bash
# Verify you are operating within the isolated Linux filesystem (Path must not start with /mnt/c/)
pwd
# Expected output structure: /home/<username>/projects/weather-intelligence

# Confirm Node.js runtime and package manager versions are modern (Node 20+ required)
node -v
npm -v

# Ensure the native Ubuntu Docker engine background daemon is active
sudo service docker start
docker ps

```

---

## 💻 Path 1: Running the Application Locally (Node.js/Vite)

Use this method to install dependencies and test the application uncontainerized inside the WSL environment.

1. **Navigate to the Linux filesystem project root:**
```bash
cd ~/projects/weather-intelligence

```


2. **Clear out stale cache and perform a clean dependency install:**
```bash
rm -rf node_modules package-lock.json
npm install

```


3. **Launch the local development server:**
```bash
npm run dev

```



**Accessing the App:** Look at the terminal output logs for the active port. Open a web browser on Windows and navigate to `http://localhost:3000` or `http://localhost:5173`.
*(To shut down the local development server, press **`Ctrl + C`** in your active terminal pane).*

---

## 🐳 Path 2: Running the Application Containerized (Docker Engine)

Use this method to execute the multi-stage build blueprint and serve the compiled web assets via a high-performance, isolated Nginx server layer inside WSL.

1. **Ensure your terminal context is inside the deployment directory:**
```bash
cd ~/projects/weather-intelligence

```


2. **Compile the production container image utilizing the root Dockerfile:**
```bash
docker build -t weather-intelligence .

```


3. **Instantiate the container runtime process mapped to host network port 8080:**
```bash
docker run --rm -p 8080:8080 weather-intelligence

```


*(If port 8080 is locked by another process on your machine, shift the external binding to an open port: `docker run --rm -p 8081:8080 weather-intelligence`).*

---

## 📝 Mandatory Quality Assurance Validation Checklist

While your production container instance is actively running, open your web browser on Windows and verify the following evaluation criteria:

| Target Evaluation Check | Target Browser Mapping | Expected Operational Behavior |
| --- | --- | --- |
| **Container Health Check** | `http://localhost:8080/health` | Viewport outputs a clean plaintext string displaying: `ok` |
| **Primary Region Search** | `http://localhost:8080` | Search **Chennai**. Dashboard layout renders live temperature elements and forecast. |
| **Secondary Region Search** | `http://localhost:8080` | Search **London**. Regional visualizations and planning alerts update instantly. |
| **Error Exception Handling** | `http://localhost:8080` | Search an invalid string (e.g., `xyz999`). App catches error with a "City not found" banner. |
| **SPA Router State Check** | Press **F5** (Hard Refresh) | Internal Nginx routing rules handle the loop smoothly without flashing 404 pages. |

---

## 🔒 Responsible AI & Security Compliance Guardrails

* **Zero-Credential Policy:** No API keys, Google Cloud authentication tokens, Gemini private integration configurations, or `.env` credential packages are compiled into this repository architecture.
* **Public Assets Only:** The application strictly manages data flows connecting to the public, unauthenticated Open-Meteo REST service layers. No proprietary business records or private dataset files are utilized.

```

```