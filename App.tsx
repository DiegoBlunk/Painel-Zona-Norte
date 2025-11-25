import React, { useState } from 'react';
import Layout from './components/Layout';
import PrincipalView from './views/PrincipalView';
import CoordenadoresView from './views/CoordenadoresView';
import AcsView from './views/AcsView';
import CadastroView from './views/CadastroView';
import { ViewState, Coordinator, ACS, Unit } from './types';
import { INITIAL_COORDINATORS, INITIAL_ACS, INITIAL_UNITS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('PRINCIPAL');
  
  // App state simulation
  const [coordinators, setCoordinators] = useState<Coordinator[]>(INITIAL_COORDINATORS);
  const [acsList, setAcsList] = useState<ACS[]>(INITIAL_ACS);
  const [units, setUnits] = useState<Unit[]>(INITIAL_UNITS);

  // Mock handlers for adding data
  const handleAddCoordinator = (newCoord: Coordinator) => {
    setCoordinators([...coordinators, { ...newCoord, id: Date.now() }]);
  };

  const handleAddAcs = (newAcs: ACS) => {
    setAcsList([...acsList, { ...newAcs, id: Date.now() }]);
  };

  const handleAddUnit = (newUnit: Unit) => {
    setUnits([...units, { ...newUnit, id: Date.now() }]);
  };

  const renderView = () => {
    switch (currentView) {
      case 'PRINCIPAL':
        return <PrincipalView coordinators={coordinators} acsList={acsList} />;
      case 'COORDENADORES':
        return <CoordenadoresView coordinators={coordinators} />;
      case 'ACS':
        return <AcsView acsList={acsList} />;
      case 'CADASTRAR':
        return (
          <CadastroView 
            onAddCoordinator={handleAddCoordinator} 
            onAddAcs={handleAddAcs}
            onAddUnit={handleAddUnit}
          />
        );
      default:
        return <PrincipalView coordinators={coordinators} acsList={acsList} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;
