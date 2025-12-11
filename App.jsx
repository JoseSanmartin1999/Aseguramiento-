// src/App.jsx
import React, { useState, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/CyberNeon.css'; 
import { Container, Row, Col, Alert } from 'react-bootstrap';

import CyberNavbar from './components/CyberNavbar';
import CyberHeroBanner from './components/CyberHeroBanner';
import CyberFooter from './components/CyberFooter'; 
import MetricCard from './components/MetricCard';
import PdfReportGenerator from './components/PdfReportGenerator';
import { calculateMTBF, calculateTPR, calculateCC, calculateICP } from './utils/metrics'; 


const METRICS_DATA = [
  {
    title: "1. Fiabilidad (Reliability) - MTBF",
    formula: "MTBF = Tiempo Total (horas) / N° Fallos",
    calculateFunction: calculateMTBF,
    initialData: { tiempo: 168, fallos: 8 },
    inputs: [
      { key: 'tiempo', label: 'Tiempo Total de Operación (Horas)', min: 0, type: 'float' },
      { key: 'fallos', label: 'Número de Fallos Críticos', min: 0, type: 'int' },
    ],
    chartParams: {
      key: 'mtbf',      
      ideal: 72,        
      color: '#00ffc4' 
    }
  },
  {
    title: "2. Rendimiento (Performance) - TPR",
    formula: "TPR = Σ Tiempos (ms) / # Solicitudes",
    calculateFunction: calculateTPR,
    initialData: { tiempos: 5400, solicitudes: 300 },
    inputs: [
      { key: 'tiempos', label: 'Tiempo Total Acumulado (milisegundos)', min: 0, type: 'float' },
      { key: 'solicitudes', label: 'Número de Solicitudes Procesadas', min: 1, type: 'int' },
    ],
    chartParams: {
      key: 'tpr',
      ideal: 200,      // Menor es mejor. Se usa como el target para el 100% de la gráfica
      color: '#ff00ff' 
    }
  },
  {
    title: "3. Mantenibilidad - Complejidad Ciclomática (CC)",
    formula: "CC = E - N + 2P (Donde E=Aristas, N=Nodos, P=Componentes Conectados)",
    calculateFunction: calculateCC,
    initialData: { E: 25, N: 20, P: 1 },
    inputs: [
      { key: 'E', label: 'Aristas (E)', min: 0, type: 'int' },
      { key: 'N', label: 'Nodos (N)', min: 0, type: 'int' },
      { key: 'P', label: 'Componentes Conectados (P)', min: 1, type: 'int' },
    ],
    chartParams: {
      key: 'cc',
      ideal: 10,       // Menor es mejor. Se usa como el target para el 100% de la gráfica
      color: '#00ffc4'
    }
  },
  {
    title: "4. Calidad del Proceso - Índice de Cumplimiento (ICP)",
    formula: "ICP = (Actividades Realizadas / Planificadas) * 100",
    calculateFunction: calculateICP,
    initialData: { realizadas: 13, planificadas: 15 },
    inputs: [
      { key: 'realizadas', label: 'Actividades Realizadas', min: 0, type: 'int' },
      { key: 'planificadas', label: 'Actividades Planificadas', min: 1, type: 'int' },
    ],
    chartParams: {
      key: 'icp',
      ideal: 100,      
      color: '#ff6347' 
    }
  },
];


function App() {
  const [allResults, setAllResults] = useState({});

  const handleResultChange = useCallback((metricTitle, result) => {
    setAllResults(prevResults => ({
      ...prevResults,
      [metricTitle]: result,
    }));
  }, []);

  return (
    <div style={{ backgroundColor: '#0d0d0d' }}>
      <CyberNavbar /> 
      <CyberHeroBanner />
      
      <Container className="my-5 container-custom"> 
        <h1 className="text-center mb-4">
          🛠️ Calculadora de Métricas de Calidad de Software
        </h1>
        
        <Alert variant="dark" className="text-center" style={{ borderColor: '#ff00ff', color: '#ff00ff', background: '#222' }}>
          Ingrese y modifique los parámetros para generar una evaluación en tiempo real.
        </Alert>
        <hr />

        <Row>
          <Col>
            {METRICS_DATA.map(metric => (
              <MetricCard
                key={metric.title}
                {...metric}
                onResultChange={handleResultChange}
                chartParams={metric.chartParams} 
              />
            ))}
          </Col>
        </Row>
        
        <PdfReportGenerator allResults={allResults} />
      </Container>
      
      <CyberFooter />
    </div>
  );
}

export default App;