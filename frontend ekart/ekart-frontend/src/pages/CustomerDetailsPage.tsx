import { useState, useEffect } from 'react';

import { getCustomerProfile } from '../services/authService';

import { useAuth } from '../context/AuthContext';

import { toast } from 'react-toastify';

import { FiUser, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';


 

const CustomerDetailsPage = () => {

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  useEffect(() => {

    fetchProfile();


 

  }, []);


 

  const fetchProfile = async () => {

    try {

      const data = await getCustomerProfile(user.emailId);

      setProfile(data);


 

    } catch (err) {

      toast.error('Failed to load profile');


 

    } finally {

      setLoading(false);


 

    }

  };


 

  if (loading) return (

    <div className="page-container text-center">

      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />

    </div>


 

  );


 

  return (

    <div className="page-container">

      <div className="container">

        <div className="row justify-content-center">

          <div className="col-md-6">

            <div className="cart-summary-card text-center">

              <div className="mb-4">

                <div style={{

                  width: '70px', height: '70px', borderRadius: '50%',

                  backgroundColor: '#0d6efd',

                  display: 'flex', alignItems: 'center', justifyContent: 'center',

                  margin: '0 auto', fontSize: '1.8rem', color: '#fff'


 

                }}>

                  {profile?.name?.charAt(0).toUpperCase()}

                </div>

                <h3 className="mt-3">{profile?.name}</h3>

              </div>

              <div className="text-start">

                {[

                  { icon: <FiMail />, label: 'Email', value: profile?.emailId },

                  { icon: <FiPhone />, label: 'Phone', value: profile?.phoneNumber },

                  { icon: <FiMapPin />, label: 'Address', value: profile?.address },


 

                ].map((item, i) => (

                  <div key={i} className="d-flex align-items-start gap-3 py-3"

                    style={{ borderBottom: '1px solid #e0e0e0' }}>

                    <span style={{ color: '#0d6efd', marginTop: '2px' }}>{item.icon}</span>

                    <div>

                      <small className="text-muted">{item.label}</small>

                      <p className="mb-0">{item.value || 'N/A'}</p>

                    </div>

                  </div>


 

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};


 

export default CustomerDetailsPage;