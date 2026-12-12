import React from 'react';
import Navbar from '../Navbar/Navbar';
import { useAppContext } from '../../context/AppContext';
import './CustomerDetails.css';

 
const CustomerDetails: React.FC = () => {
      const { currentUser } = useAppContext();
   if (!currentUser) return null;
 
 
 return (
        <div className="profile-wrapper">
          <Navbar />
         <div className="profile-content">
            <div className="profile-card">
              <div className="profile-header">
                <div className="profile-avatar">👤</div>
               <h2 className="profile-name">{currentUser.name}</h2>
             </div>
             <div className="profile-info-row">
                <div className="profile-info-block">
                  <div className="profile-info-label">Mail / Phone</div>
                 <div className="profile-info-value">{currentUser.email}</div>
                 <div className="profile-info-value">{currentUser.phoneNumber}</div>
               </div>
               <div className="profile-info-block">
                  <div className="profile-info-label">Address</div>
                 <div className="profile-info-value">{currentUser.address}</div>
               </div>
             </div>
           </div>
         </div>
       </div>
    
     );
};
   
 
   export default CustomerDetails;
 
 