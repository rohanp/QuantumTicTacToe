import React from 'react';
import ReactDOM from 'react-dom';
import ReactDipper from 'react-dipper';
import OfflineApp from '../src/components/OfflineApp.js';

ReactDOM.render(
  <div id="container">
    <ReactDipper styleParams={{ backgroundColor: "none !important" }} />
    <div className="overlay">
      <div className="withinOverlay">
        <div className="board"><OfflineApp /></div>
      </div>
    </div>
  </div>,
  document.getElementById('root')
);
