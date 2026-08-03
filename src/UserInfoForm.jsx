import { useState } from 'react';
import './UserInfoForm.css';

export default function UserInfoForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    fathersName: '',
    mothersName: '',
    mobileNumber: '',
    emailAddress: '',
    faxNumber: '',
    address: '',
    companyName: '',
    action: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleActionChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      action: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate that an action is selected
    if (!formData.action) {
      alert('Please select an action (Ship, Merge, or PR)');
      return;
    }
    // Log form data for demonstration
    console.log('Form submitted with data:', formData);
    setSubmitted(true);
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        firstName: '',
        surname: '',
        fathersName: '',
        mothersName: '',
        mobileNumber: '',
        emailAddress: '',
        faxNumber: '',
        address: '',
        companyName: '',
        action: '',
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2 className="form-title">User Information Form</h2>
        {submitted ? (
          <div className="success-message">
            <p>✓ Form submitted successfully with action: <strong>{formData.action}</strong></p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="user-form">
            <fieldset className="form-section">
              <legend className="section-title">Personal Information</legend>

              <div className="form-group">
                <label htmlFor="firstName" className="form-label">
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your first name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="surname" className="form-label">
                  Surname <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="surname"
                  name="surname"
                  value={formData.surname}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your surname"
                />
              </div>

              <div className="form-group">
                <label htmlFor="fathersName" className="form-label">
                  Father's Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="fathersName"
                  name="fathersName"
                  value={formData.fathersName}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your father's name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="mothersName" className="form-label">
                  Mother's Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="mothersName"
                  name="mothersName"
                  value={formData.mothersName}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your mother's name"
                />
              </div>
            </fieldset>

            <fieldset className="form-section">
              <legend className="section-title">Contact Information</legend>

              <div className="form-group">
                <label htmlFor="mobileNumber" className="form-label">
                  Mobile Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="mobileNumber"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your mobile number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="emailAddress" className="form-label">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="emailAddress"
                  name="emailAddress"
                  value={formData.emailAddress}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your email address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="faxNumber" className="form-label">
                  Fax Number
                </label>
                <input
                  type="tel"
                  id="faxNumber"
                  name="faxNumber"
                  value={formData.faxNumber}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your fax number (optional)"
                />
              </div>
            </fieldset>

            <fieldset className="form-section">
              <legend className="section-title">Professional Information</legend>

              <div className="form-group">
                <label htmlFor="address" className="form-label">
                  Address <span className="required">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="form-textarea"
                  required
                  placeholder="Enter your address"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label htmlFor="companyName" className="form-label">
                  Company Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                  placeholder="Enter your company name"
                />
              </div>
            </fieldset>

            <fieldset className="form-section">
              <legend className="section-title">Action Selection <span className="required">*</span></legend>

              <div className="action-group">
                <div className="radio-group">
                  <input
                    type="radio"
                    id="actionShip"
                    name="action"
                    value="Ship"
                    checked={formData.action === 'Ship'}
                    onChange={handleActionChange}
                    className="radio-input"
                  />
                  <label htmlFor="actionShip" className="radio-label">
                    Ship
                  </label>
                </div>

                <div className="radio-group">
                  <input
                    type="radio"
                    id="actionMerge"
                    name="action"
                    value="Merge"
                    checked={formData.action === 'Merge'}
                    onChange={handleActionChange}
                    className="radio-input"
                  />
                  <label htmlFor="actionMerge" className="radio-label">
                    Merge
                  </label>
                </div>

                <div className="radio-group">
                  <input
                    type="radio"
                    id="actionPR"
                    name="action"
                    value="PR"
                    checked={formData.action === 'PR'}
                    onChange={handleActionChange}
                    className="radio-input"
                  />
                  <label htmlFor="actionPR" className="radio-label">
                    Pull Request (PR)
                  </label>
                </div>
              </div>
            </fieldset>

            <button type="submit" className="submit-button">
              Submit Form
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
