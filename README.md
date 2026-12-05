# ProCura

ProCura is a health-risk screening prototype with a React frontend, an Express/MongoDB API, and local ML inference services. It is an academic demonstration, not a medical device or diagnosis.

## Requirements

- Node.js compatible with the versions in `Backend/package.json` and `Frontend/package.json`
- Python 3.11+
- MongoDB, configured for the URI in `Backend/.env`

## Local development (Windows PowerShell)

1. Install JavaScript dependencies:

   ```powershell
   $repo = git rev-parse --show-toplevel
   Set-Location "$repo\Backend"
   npm install
   Set-Location "$repo\Frontend"
   npm install
   ```

2. Configure the backend:

   ```powershell
   $repo = git rev-parse --show-toplevel
   Set-Location $repo
   Copy-Item Backend\.env.example Backend\.env
   ```

   Edit `Backend\.env` with a reachable MongoDB URI, a long random `JWT_SECRET`, and a long random `ML_API_KEY`. Keep `.env` private and use the same `ML_API_KEY` for the Express API and ML service.

3. Install ML inference dependencies:

   ```powershell
   $repo = git rev-parse --show-toplevel
   Set-Location "$repo\Backend\MLAIM"
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   python -m pip install -r inference-requirements.txt
   ```

4. Start MongoDB, then start the application services. `start-all` reads the ML key from `Backend\.env` for the inference service:

   ```powershell
   $repo = git rev-parse --show-toplevel
   Set-Location "$repo\Backend"
   npm run start-all
   ```

5. Open the frontend at `http://localhost:5173`. The Express health endpoint is `http://localhost:5000/api/health`; the internal ML health endpoint is `http://127.0.0.1:8001/health`.

The combined command runs the React dev server, Express API, and shared FastAPI model service. If a service fails to start, its prefixed logs are printed in the same terminal. Stop all three with Ctrl+C.

## Model and data notes

- Liver scores are relative ILPD model scores, not general-population risk probabilities. The ILPD training cohort is about 71% positive; no verified target-population prevalence is available.
- Cardiovascular/Heart scores are relative model scores from a near-balanced source cohort, not individual risk probabilities.
- Diabetes estimates target self-reported diagnosed diabetes. BRFSS prediabetes responses are grouped with no reported diabetes; a low score does not rule out prediabetes.
- Prediction endpoints require the configured internal `ML_API_KEY`. `/health` is public.
- External advisor calls are disabled unless a caller explicitly supplies consent; otherwise the local fallback is used.
- OCR extraction, its evaluation against a 90% target, and Liver-model integration are not included in this local run guide.

See [Backend/README.md](Backend/README.md) for API routes, deployment configuration, model input encodings, and additional setup details.
