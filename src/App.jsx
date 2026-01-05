import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  return (
    <div className="container">
      <h1> Time Table</h1>
      <h2>2500031371 - Simhadhar</h2>

      <table className="timetable">
        
          <tr>
            <th>Day</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
          </tr>
        

        <tbody>
          
          <tr>
            <td>Monday</td>
            <td><div>25EC2101E-L</div><div>RoomNo-L303</div></td>
            <td><div>25EC2101E-L</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-S</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-S</div><div>RoomNo-L303</div></td>
          </tr>

         
          <tr>
            <td>Tuesday</td>
            <td><div>25MT1205E-L</div><div>RoomNo-L303</div></td>
            <td><div>25MT1205E-L</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-S</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-S</div><div>RoomNo-L303</div></td>
          </tr>

       
          <tr>
            <td>Wednesday</td>
            <td><div>25SC1204E-L</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-L</div><div>RoomNo-L303</div></td>
            <td><div>25EC2101E-S</div><div>RoomNo-L303</div></td>
            <td><div>25EC2101E-S</div><div>RoomNo-L303</div></td>
            <td><div>25UC1204E-P</div><div>RoomNo-L303</div></td>
            <td><div>25UC1204E-P</div><div>RoomNo-L303</div></td>
          </tr>

     
          <tr>
            <td>Thursday</td>
            <td><div>25SC1204E-P</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-P</div><div>RoomNo-L303</div></td>
            <td><div>25EC2101E-S</div><div>RoomNo-L303</div></td>
            <td><div>25EC2101E-S</div><div>RoomNo-L303</div></td>
            <td><div>25UC1204E-P</div><div>RoomNo-L303</div></td>
            <td><div>25UC1204E-P</div><div>RoomNo-L303</div></td>
          </tr>

         
          <tr>
            <td>Friday</td>
            <td><div>25MT1205E-P</div><div>RoomNo-L303</div></td>
            <td><div>25MT1205E-P</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-P</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-P</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
          </tr>

          
          <tr>
            <td>Saturday</td>
            <td><div>25MT1205E-P</div><div>RoomNo-L303</div></td>
            <td><div>25MT1205E-P</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-P</div><div>RoomNo-L303</div></td>
            <td><div>25CS1201E-P</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
            <td><div>25SC1204E-S</div><div>RoomNo-L303</div></td>
          </tr>

        </tbody>
      </table>
    </div>
  );
}

export default App;

 