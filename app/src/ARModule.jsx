import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { createXRStore, XR } from '@react-three/xr';
import { Canvas, useThree } from '@react-three/fiber';
import { useGLTF, Environment, OrbitControls, DeviceOrientationControls, Center, Resize, useAnimations, Html } from '@react-three/drei';
import { ArrowLeft, CheckCircle2, AlertTriangle, Camera, ChevronRight, ScanLine, Target } from 'lucide-react';
import * as THREE from 'three';
import FireScenario from './modules/fire/FireScenario';
import Assessment from './Assessment';

import { useFrame } from '@react-three/fiber';

function WebXRHitTestManager({ isPlaced, onPlaced, children }) {
  const { gl } = useThree();
  const reticleRef = React.useRef();
  const groupRef = React.useRef();
  const [hitSource, setHitSource] = useState(null);

  useEffect(() => {
    const xr = gl.xr;
    if (!xr || !xr.isPresenting) return;
    const session = xr.getSession();
    if (!session) return;

    let localHitSource = null;
    session.requestReferenceSpace('viewer').then((refSpace) => {
      session.requestHitTestSource({ space: refSpace }).then((source) => {
        localHitSource = source;
        setHitSource(source);
      });
    });

    const handleSelect = () => {
      if (!isPlaced && reticleRef.current?.visible) {
        // Place the anchor at the reticle's location
        const position = new THREE.Vector3();
        const quaternion = new THREE.Quaternion();
        const scale = new THREE.Vector3();
        reticleRef.current.matrix.decompose(position, quaternion, scale);
        
        groupRef.current.position.copy(position);
        
        // Only keep the Y rotation so it faces generally the camera but stands upright
        const euler = new THREE.Euler().setFromQuaternion(quaternion);
        groupRef.current.rotation.set(0, euler.y, 0); 
        
        onPlaced();
      }
    };
    
    session.addEventListener('select', handleSelect);

    return () => {
      session.removeEventListener('select', handleSelect);
      if (localHitSource) localHitSource.cancel();
    }
  }, [gl.xr, isPlaced, onPlaced]);

  useFrame((state, delta, frame) => {
    if (!isPlaced && frame && hitSource && reticleRef.current) {
      const referenceSpace = gl.xr.getReferenceSpace();
      if (referenceSpace) {
        const hitTestResults = frame.getHitTestResults(hitSource);
        if (hitTestResults.length > 0) {
          const hit = hitTestResults[0];
          const pose = hit.getPose(referenceSpace);
          if (pose) {
            reticleRef.current.visible = true;
            reticleRef.current.matrix.fromArray(pose.transform.matrix);
          }
        } else {
          reticleRef.current.visible = false;
        }
      }
    }
  });

  return (
    <>
      {!isPlaced && (
        <>
          <group ref={reticleRef} matrixAutoUpdate={false} visible={false}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.2, 0.3, 32]} />
              <meshBasicMaterial color="#10b981" />
            </mesh>
          </group>
          <Html fullscreen style={{ pointerEvents: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '24px' }}>
            <div className="card" style={{ pointerEvents: 'auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', maxWidth: '300px' }}>
              <ScanLine size={48} color="var(--primary)" />
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-main)' }}>Move your phone to scan the surface.</h3>
              <p className="text-small" style={{ margin: 0 }}>Point at the floor until the green ring appears, then tap the screen.</p>
            </div>
          </Html>
        </>
      )}
      <group ref={groupRef} visible={isPlaced}>
        {children}
      </group>
    </>
  );
}

function FallbackARSceneManager({ isPlaced, onPlaced, children }) {
  const { camera } = useThree();
  const groupRef = React.useRef();
  const [anchored, setAnchored] = useState(false);

  useEffect(() => {
    if (isPlaced && groupRef.current && !anchored) {
      const direction = new THREE.Vector3();
      camera.getWorldDirection(direction);
      direction.y = 0; 
      direction.normalize();
      
      const distance = 3;
      const placement = new THREE.Vector3().copy(camera.position).add(direction.multiplyScalar(distance));
      placement.y = camera.position.y - 1.5; 
      
      groupRef.current.position.copy(placement);
      groupRef.current.lookAt(camera.position.x, groupRef.current.position.y, camera.position.z);
      setAnchored(true);
    }
  }, [isPlaced, camera, anchored]);

  if (!isPlaced) {
    return (
      <Html fullscreen style={{ pointerEvents: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '24px' }}>
        <div className="card" style={{ pointerEvents: 'auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', maxWidth: '300px' }}>
          <ScanLine size={48} color="var(--primary)" />
          <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-main)' }}>Point your camera at a clear surface.</h3>
          
          <button className="btn btn-primary btn-full" onClick={() => onPlaced()} style={{ marginTop: '16px' }}>
            <Target size={18} /> PLACE TRAINING SCENARIO
          </button>
        </div>
      </Html>
    );
  }

  return <group ref={groupRef}>{children}</group>;
}

const store = createXRStore({
  emulate: false,
  depthSensing: true,
  handTracking: true
});

function WebcamBackground() {
  const videoRef = React.useRef(null);
  
  useEffect(() => {
    let currentStream = null;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      .then((stream) => {
        currentStream = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Camera access denied or not available", err);
      });
      
    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);
  
  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        zIndex: -1
      }}
    />
  );
}

const TRAINING_STEPS = {
  fire: [
    { title: 'Identify Exit', desc: 'Locate the nearest emergency exit route.', model: 'low_poly_exit_sign__emergency_light_3d_model.glb' },
    { title: 'P - PULL', desc: 'Pull the pin on the extinguisher to break the tamper seal.', model: 'handheld_fire_extinguisher.glb' },
    { title: 'A - AIM', desc: 'Aim low, pointing the nozzle or hose at the base of the fire.', model: 'handheld_fire_extinguisher.glb' },
    { title: 'S - SQUEEZE', desc: 'Squeeze the handle to release the extinguishing agent.', model: 'handheld_fire_extinguisher.glb' },
    { title: 'S - SWEEP', desc: 'Sweep from side to side at the base of the fire until it appears to be out.', model: 'handheld_fire_extinguisher.glb' }
  ],
  gas: [
    { title: 'Identify Hazard', desc: 'Recognize the gas leak alarm and immediately stop all hot work.', model: 'h2s_gas_detector.glb' },
    { title: 'Don PPE', desc: 'Put on your emergency gas mask and ensure a secure, airtight seal.', model: 'russian_gp-5__gas_mask_-_filter_damaged.glb' },
    { title: 'Buddy System', desc: 'Locate your designated buddy and verify they are also masked up.', model: 'two_miners.glb' },
    { title: 'Evacuate', desc: 'Move swiftly to the designated safe assembly point against the wind direction.', model: 'direction_arrow.glb' }
  ],
  ppe: [
    { title: 'Review Protocol', desc: 'Always review the safety notice board before entering active zones.', model: 'safety_notice_board.glb' },
    { title: 'Head Protection', desc: 'Put on a certified safety helmet to prevent falling debris injuries.', model: 'miners_helmetsafety_helmet.glb' },
    { title: 'Ear Protection', desc: 'Wear safety headphones to protect against high decibel machinery noise.', model: 'safety_headphones.glb' },
    { title: 'Visibility', desc: 'Ensure you are wearing a high-visibility safety vest at all times.', model: 'safety_vest.glb' },
    { title: 'Secure Area', desc: 'Set up danger barriers around the machinery before commencing maintenance.', model: 'danger_barrier_proops.glb' }
  ]
};

function StepModel({ stepData, stepIndex, totalSteps, onNext, onCancel, isLastStep }) {
  const { scene, animations } = useGLTF('/models/' + stepData.model);
  const { actions } = useAnimations(animations, scene);

  // We want to force a re-render/clone of the scene if the URL is the same but it's a new step
  // otherwise ThreeJS will re-use the exact same mesh object.
  const clonedScene = React.useMemo(() => scene.clone(), [scene, stepIndex]);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      actions[actionName].reset().fadeIn(0.5).play();
    }
  }, [actions]);

  return (
    <group position={[0, 0, 0]}>
      <Center>
        <Resize scale={3}>
          <primitive object={clonedScene} />
        </Resize>
      </Center>
      
      {/* 2D HTML Overlay sticking to the 3D model. Always faces camera, perfectly sharp! */}
      <Html position={[0, 1.8, 0]} center zIndexRange={[100, 0]} style={{
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        width: '350px',
        pointerEvents: 'auto'
      }}>
        <div style={{ background: 'var(--primary)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '12px', letterSpacing: '1px' }}>
          STEP {stepIndex + 1} OF {totalSteps}
        </div>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '1.5rem', color: '#fff' }}>{stepData.title}</h3>
        <p style={{ margin: '0 0 20px 0', color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.5' }}>
          {stepData.desc}
        </p>
        <div style={{ display: 'flex', gap: '16px', width: '100%', justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" onClick={onNext}>
            {isLastStep ? 'Finish Training' : 'Next Step'} <ChevronRight size={18} />
          </button>
        </div>
      </Html>
    </group>
  );
}

// Pre-load all models to prevent stuttering
Object.values(TRAINING_STEPS).flat().forEach(step => {
  useGLTF.preload('/models/' + step.model);
});

const ARModule = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const moduleType = searchParams.get('module') || 'fire';
  const [inAR, setInAR] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [assessmentStats, setAssessmentStats] = useState(null);
  const [usingWebcamFallback, setUsingWebcamFallback] = useState(false);
  const [isPlaced, setIsPlaced] = useState(false);
  
  const [currentStep, setCurrentStep] = useState(0);
  const steps = TRAINING_STEPS[moduleType];

  const startAR = async () => {
    try {
      await store.enterAR();
      setInAR(true);
      setUsingWebcamFallback(false);
    } catch (err) {
      console.log('WebXR failed, falling back to laptop webcam.', err);
      setInAR(true);
      setUsingWebcamFallback(true);
    }
  };

  const stopAR = () => {
    setInAR(false);
    setUsingWebcamFallback(false);
    setIsPlaced(false);
    setCurrentStep(0);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setCompleted(true);
      stopAR();
    }
  };

  return (
    <div style={{ position: 'relative', height: '100%', padding: '16px' }}>
      {!inAR && !completed && (
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
          <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', cursor: 'pointer', marginBottom: '24px', fontSize: '1rem', fontWeight: 500, padding: 0 }}>
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
          
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ padding: '16px', background: moduleType === 'fire' ? 'var(--danger-bg)' : moduleType === 'gas' ? 'var(--warning-bg)' : '#DBEAFE', borderRadius: '12px' }}>
              <Target color={moduleType === 'fire' ? 'var(--danger)' : moduleType === 'gas' ? 'var(--warning)' : '#2563EB'} size={32} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.8rem' }}>
                {moduleType === 'fire' ? 'FIRE & EXPLOSION RESPONSE' : moduleType === 'gas' ? 'GAS LEAK & CONFINED SPACE' : 'MACHINERY & GENERAL PPE'}
              </h1>
              <span className="badge badge-success" style={{ marginTop: '8px', display: 'inline-block' }}>AR Simulation</span>
            </div>
          </div>

          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Training Objective</h3>
          <ul style={{ paddingLeft: '24px', marginBottom: '32px', color: 'var(--text-main)', lineHeight: '1.8' }}>
            <li>Identify emergency hazards in a realistic environment</li>
            <li>Locate and select the appropriate safety equipment</li>
            <li>Follow critical emergency protocols correctly</li>
            <li>Execute safe evacuation procedures</li>
          </ul>

          <div className="grid grid-2" style={{ background: 'var(--bg-main)', padding: '24px', borderRadius: '8px', marginBottom: '32px' }}>
            <div>
              <p className="text-small" style={{ marginBottom: '4px' }}>Duration</p>
              <h4 style={{ margin: 0 }}>8 minutes</h4>
            </div>
            <div>
              <p className="text-small" style={{ marginBottom: '4px' }}>Difficulty</p>
              <h4 style={{ margin: 0 }}>Intermediate</h4>
            </div>
            <div>
              <p className="text-small" style={{ marginBottom: '4px' }}>Mode</p>
              <h4 style={{ margin: 0 }}>Augmented Reality (AR)</h4>
            </div>
            <div>
              <p className="text-small" style={{ marginBottom: '4px' }}>Language</p>
              <h4 style={{ margin: 0 }}>English / Hindi / Santali</h4>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="btn btn-primary" onClick={startAR} style={{ flex: 2, padding: '16px', fontSize: '1.1rem' }}>
              START AR TRAINING
            </button>
            <button className="btn btn-secondary" style={{ flex: 1 }}>
              Training Instructions
            </button>
          </div>
        </div>
      )}

      {completed && (
        <div className="card" style={{ marginTop: '24px', maxWidth: '800px', margin: '0 auto' }}>
          <Assessment 
            moduleType={moduleType} 
            stats={assessmentStats}
            onRetry={() => {
              setCompleted(false);
              setCurrentStep(0);
              setAssessmentStats(null);
            }}
          />
        </div>
      )}

      {inAR && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999, background: '#000', margin: 0, padding: 0 }}>
          <button 
            onClick={stopAR} 
            style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 10000, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', padding: '12px', borderRadius: '50%', color: 'white', cursor: 'pointer', backdropFilter: 'blur(10px)' }}
          >
            ✕
          </button>
          {usingWebcamFallback && <WebcamBackground />}
          <Canvas camera={{ position: [0, 1.6, 2], fov: 60 }} style={{ background: 'transparent' }}>
            <XR store={store}>
              <React.Suspense fallback={null}>
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 10]} intensity={2} />
                <Environment preset="city" />
                
                {usingWebcamFallback ? (
                  <DeviceOrientationControls />
                ) : (
                  <OrbitControls />
                )}
                
                {usingWebcamFallback ? (
                  <FallbackARSceneManager isPlaced={isPlaced} onPlaced={() => setIsPlaced(true)}>
                    {moduleType === 'fire' ? (
                      <FireScenario onComplete={(stats) => { setAssessmentStats(stats); setCompleted(true); stopAR(); }} />
                    ) : (
                      <StepModel 
                        key={currentStep}
                        stepData={steps[currentStep]}
                        stepIndex={currentStep}
                        totalSteps={steps.length}
                        onNext={nextStep}
                        onCancel={stopAR}
                        isLastStep={currentStep === steps.length - 1}
                      />
                    )}
                  </FallbackARSceneManager>
                ) : (
                  <WebXRHitTestManager isPlaced={isPlaced} onPlaced={() => setIsPlaced(true)}>
                    {moduleType === 'fire' ? (
                      <FireScenario onComplete={(stats) => { setAssessmentStats(stats); setCompleted(true); stopAR(); }} />
                    ) : (
                      <StepModel 
                        key={currentStep}
                        stepData={steps[currentStep]}
                        stepIndex={currentStep}
                        totalSteps={steps.length}
                        onNext={nextStep}
                        onCancel={stopAR}
                        isLastStep={currentStep === steps.length - 1}
                      />
                    )}
                  </WebXRHitTestManager>
                )}
              </React.Suspense>
            </XR>
          </Canvas>
        </div>
      )}
    </div>
  );
};

export default ARModule;
