# Suraksha AR (Jharkhand Mining AR)

Suraksha AR is an immersive Augmented Reality (AR) application built for safety training in the mining sector. This project provides an interactive and highly engaging training platform aimed at improving safety protocols, awareness, and rapid response to emergencies in mining environments.


> **Train for high-risk moments before they happen:** Practise mining emergency scenarios in an interactive AR environment and track assessment progress.
## 🚀 Features

- **Interactive AR Modules:** Built with `Three.js` and `@react-three/xr`, trainees can interact with 3D simulations of real-world scenarios (e.g., Fire & Explosion response).
- **Safety Assessments:** Real-time performance tracking and scoring based on user actions during the simulation (e.g., hazard identification, equipment selection, evacuation).
- **Certification System:** Generates digital certificates upon successfully passing the assessments (>80% score). Includes QR code-based verification.
- **Progress Tracking:** A comprehensive dashboard to monitor trainees, track compliance, and overview performance.
- **Cross-Platform:** Developed as a responsive web app and packaged into a native Android app using `Capacitor`.

## 🛠️ Tech Stack

- **Frontend Framework:** React 19, Vite
- **AR / 3D Graphics:** Three.js, React Three Fiber, React Three XR, React Three Drei
- **Mobile Integration:** Capacitor (Android)
- **Routing:** React Router DOM
- **UI Elements:** Lucide React (Icons), Custom CSS (`index.css`)
- **Utilities:** `qrcode.react` for certificate generation

## 📊 Application Flowchart

The following flowchart illustrates the user journey and logical flow of the Suraksha AR application:

```mermaid
graph TD
    A([Trainee / User]) -->|Launches App| B[Main Dashboard]
    B --> C{Main Menu Navigation}
    
    C -->|Selects 'Training'| D[AR Training Hub]
    C -->|Selects 'Assessments'| F[Assessment Module]
    C -->|Selects 'Certificates'| E[Certificate Management]
    
    D --> D1[Fire & Explosion Simulation]
    D --> D2[General Safety Simulation]
    
    D1 --> F
    D2 --> F
    
    F -->|Calculate Score| F1{Passed >= 80%?}
    
    F1 -->|Yes| G[Generate Digital Certificate]
    F1 -->|No| H[Review Mistakes & Retry Module]
    H --> D
    
    G --> I[View Certificate & QR Code]
    I --> J[Certificate Verification System]
```

## 📂 Project Structure

```
SIH AR/
├── app/
│   ├── android/       # Capacitor Android project files
│   ├── public/        # Static assets
│   ├── src/           # React Source Code (App, Dashboard, ARModule, Assessment, etc.)
│   ├── package.json   # Project dependencies
│   ├── vite.config.js # Vite configuration
│   └── index.html     # Application entry point
├── Models/            # 3D models and assets used in AR simulations
└── README.md          # Project documentation
```

## 💻 Running the Project Locally

1. **Navigate to the app directory:**
   ```bash
   cd app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Run on Android (Capacitor):**
   ```bash
   npx cap sync android
   npx cap open android
   ```
