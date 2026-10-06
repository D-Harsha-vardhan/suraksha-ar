import React, { useState, useEffect } from 'react';
import { useGLTF, Html, Center, Resize, ContactShadows } from '@react-three/drei';
import { ShieldAlert, ChevronRight } from 'lucide-react';
import * as THREE from 'three';

// Reusable interactive object
function InteractiveObject({ url, position, scale = 1, onClick, highlight = false, isHazard = false, label }) {
  const { scene } = useGLTF(url);
  const clonedScene = React.useMemo(() => scene.clone(), [scene]);
  
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      <Center bottom>
        <Resize scale={scale}>
          <primitive object={clonedScene} />
        </Resize>
      </Center>
      
      {/* Professional ground-based highlight ring instead of a wireframe sphere */}
      {highlight && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[scale * 0.6, scale * 0.7, 32]} />
          <meshBasicMaterial color={isHazard ? "#ef4444" : "#06b6d4"} transparent opacity={0.8} />
        </mesh>
      )}
      
      <ContactShadows resolution={256} scale={scale * 2} blur={2} opacity={0.4} far={scale} />
      
      {label && (
        <Html position={[0, scale + 0.5, 0]} center style={{ pointerEvents: 'none', background: 'rgba(15, 23, 42, 0.9)', color: 'white', padding: '6px 12px', borderRadius: '6px', fontSize: '13px', whiteSpace: 'nowrap', border: `1px solid ${isHazard ? '#ef4444' : '#06b6d4'}` }}>
          {label}
        </Html>
      )}
    </group>
  );
}

// Preload assets
useGLTF.preload('/models/propane_and_gas_tanks_set_-_game_ready.glb');
useGLTF.preload('/models/fire_alarm_button.glb');
useGLTF.preload('/models/handheld_fire_extinguisher.glb');
useGLTF.preload('/models/fire_extinguisher_pack.glb');
useGLTF.preload('/models/low_poly_exit_sign__emergency_light_3d_model.glb');
useGLTF.preload('/models/emergency_fire_escape__exit_door_low_poly.glb');

export default function FireScenario({ onComplete }) {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');
  const [passSubStep, setPassSubStep] = useState(0); // 0=pull, 1=aim, 2=squeeze, 3=sweep
  const [mistakes, setMistakes] = useState(0);

  const handleHazardClick = () => {
    if (step === 1) {
      setMessage('Hazard identified.');
      setProgress(20);
      setTimeout(() => { setMessage(''); setStep(2); }, 2000);
    }
  };

  const handleEStopClick = () => {
    if (step === 2) {
      setMessage('Emergency stop activated. Equipment isolated.');
      setProgress(40);
      setTimeout(() => { setMessage(''); setStep(3); }, 2000);
    }
  };

  const handleExtinguisherSelect = (isCorrect) => {
    if (step === 4) {
      if (isCorrect) {
        setMessage('Correct extinguisher selected.');
        setProgress(60);
        setTimeout(() => { setMessage(''); setStep(5); }, 2000);
      } else {
        setMessage('Incorrect selection. Check fire classification.');
        setMistakes(m => m + 1);
      }
    }
  };

  const handlePASS = (action) => {
    if (step === 5) {
      if (passSubStep === 0 && action === 'pull') {
        setMessage('Safety pin removed.'); setPassSubStep(1);
      } else if (passSubStep === 1 && action === 'aim') {
        setMessage('Aim confirmed.'); setPassSubStep(2);
      } else if (passSubStep === 2 && action === 'squeeze') {
        setMessage('Extinguisher discharging...'); setPassSubStep(3);
      } else if (passSubStep === 3 && action === 'sweep') {
        setMessage('Fire controlled... Wait, smoke is increasing!');
        setProgress(80);
        setTimeout(() => { setMessage(''); setStep(6); }, 3000);
      }
    }
  };

  const handleExitClick = () => {
    if (step === 7) {
      setMessage('Safely evacuated to assembly point.');
      setProgress(100);
      setTimeout(() => onComplete({ mistakes }), 2000);
    }
  };

  return (
    <group>
      {/* Mobile-First Fullscreen HUD Overlay */}
      <Html fullscreen style={{ pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px', height: '100%', boxSizing: 'border-box' }}>
        
        {/* TOP HUD */}
        <div style={{ background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(8px)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ color: 'white', fontWeight: 'bold', letterSpacing: '1px' }}>FIRE RESPONSE</span>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{step} / 7</span>
          </div>
          {/* Progress Bar */}
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* DECISION OVERLAY (Only shows when needed) */}
        {step === 3 && (
          <div style={{ alignSelf: 'center', pointerEvents: 'auto', background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(12px)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', width: '90%', maxWidth: '400px' }}>
            <ShieldAlert size={48} color="#f59e0b" style={{ margin: '0 auto 12px' }} />
            <h3 style={{color:'white', margin:'0 0 8px'}}>IS IT SAFE TO RESPOND?</h3>
            <p style={{color:'var(--text-muted)', marginBottom:'16px'}}>Assess the fire size and conditions.</p>
            <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
              <button className="btn btn-primary" onClick={() => setStep(4)}>YES — SAFE TO RESPOND</button>
              <button className="btn btn-secondary" onClick={() => { setMistakes(m => m + 1); setStep(7); }}>NO — EVACUATE</button>
            </div>
          </div>
        )}

        {/* UNSAFE OVERLAY */}
        {step === 6 && (
          <div style={{ alignSelf: 'center', pointerEvents: 'auto', background: 'rgba(220, 38, 38, 0.95)', backdropFilter: 'blur(12px)', padding: '24px', borderRadius: '16px', textAlign: 'center', width: '90%', maxWidth: '400px' }}>
            <ShieldAlert size={48} color="white" style={{ margin: '0 auto 12px' }} />
            <h3 style={{color:'white', margin:'0 0 8px'}}>CONDITIONS UNSAFE</h3>
            <p style={{color:'rgba(255,255,255,0.9)', marginBottom:'16px'}}>Smoke is severe. Do not attempt to extinguish.</p>
            <button className="btn" style={{background:'white', color:'var(--danger)', width:'100%', fontWeight:'bold'}} onClick={() => setStep(7)}>EVACUATE IMMEDIATELY</button>
          </div>
        )}

        {/* BOTTOM HUD */}
        <div style={{ background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', borderRadius: '16px', padding: '16px 20px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '4px', letterSpacing: '1px' }}>CURRENT OBJECTIVE</div>
          <div style={{ color: 'white', fontSize: '1.1rem' }}>
            {step === 1 && 'Identify the fire hazard.'}
            {step === 2 && 'If safe, isolate the equipment.'}
            {step === 3 && 'Make a safety decision.'}
            {step === 4 && 'Select the appropriate extinguisher.'}
            {step === 5 && (
              <>
                {passSubStep === 0 && 'P — PULL the safety pin.'}
                {passSubStep === 1 && 'A — AIM at the base of the fire.'}
                {passSubStep === 2 && 'S — SQUEEZE the handle.'}
                {passSubStep === 3 && 'S — SWEEP from side to side.'}
              </>
            )}
            {step === 6 && 'EVACUATE IMMEDIATELY.'}
            {step === 7 && 'Find the nearest safe emergency exit.'}
          </div>
          
          {message && (
            <div style={{ marginTop: '12px', padding: '8px 12px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '8px', color: '#10b981', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ChevronRight size={16} /> {message}
            </div>
          )}
        </div>
      </Html>

      {/* 3D SCENE OBJECTS */}
      
      {/* Hazard always present until maybe end */}
      <InteractiveObject 
        url="/models/propane_and_gas_tanks_set_-_game_ready.glb" 
        position={[0, 0, 0]} scale={2} 
        onClick={() => {
          handleHazardClick();
          if (step === 5) {
             if (passSubStep === 1) handlePASS('aim');
             else if (passSubStep === 3) handlePASS('sweep');
          }
        }}
        highlight={step === 1 || (step === 5 && (passSubStep === 1 || passSubStep === 3))} 
        isHazard={true} 
      />

      {/* Emergency Stop */}
      {(step === 2 || step === 3) && (
        <InteractiveObject 
          url="/models/fire_alarm_button.glb" position={[-1.5, 1, 0]} scale={0.5} 
          onClick={handleEStopClick} highlight={step === 2} label="E-STOP"
        />
      )}

      {/* Extinguishers */}
      {step === 4 && (
        <>
          <InteractiveObject 
            url="/models/handheld_fire_extinguisher.glb" position={[-1.5, 0, 1]} scale={1.2} 
            onClick={() => handleExtinguisherSelect(true)} label="ABC Dry Chemical"
          />
          <InteractiveObject 
            url="/models/fire_extinguisher_pack.glb" position={[1.5, 0, 1]} scale={1.2} 
            onClick={() => handleExtinguisherSelect(false)} label="Water (Unsafe for Electrical)"
          />
        </>
      )}

      {/* Active Extinguisher for PASS */}
      {step === 5 && (
        <InteractiveObject 
          url="/models/handheld_fire_extinguisher.glb" position={[-1.5, 0, 1]} scale={1.2} 
          onClick={() => {
            if (passSubStep === 0) handlePASS('pull');
            else if (passSubStep === 2) handlePASS('squeeze');
          }} 
          highlight={passSubStep === 0 || passSubStep === 2}
        />
      )}

      {/* Exits for Evacuation */}
      {step === 7 && (
        <>
          <InteractiveObject 
            url="/models/low_poly_exit_sign__emergency_light_3d_model.glb" position={[2, 2.5, -2]} scale={1} 
            onClick={handleExitClick} highlight={true}
          />
          <InteractiveObject 
            url="/models/emergency_fire_escape__exit_door_low_poly.glb" position={[2, 0, -2]} scale={3} 
            onClick={handleExitClick} highlight={true}
          />
        </>
      )}

      {/* Ambient Fire glow if active */}
      {step < 6 && <pointLight position={[0, 0.5, 0]} color="red" intensity={5} distance={5} />}
      {step === 6 && <pointLight position={[0, 0.5, 0]} color="orange" intensity={15} distance={10} />}
    </group>
  );
}
