import React from 'react';
import Dashboard from './Dashboard';

function App() {
  return (
    <div className="App-container">
      {/* This now renders your main dashboard page */}
      <Dashboard />
      
      {/* Once you add routing, you will remove <Dashboard /> from here
        and set up routes to show <Dashboard /> on '/'
        and <Apply /> on '/apply'
      */}
    </div>
  );
}

export default App;