import { useState } from 'react';

const initialFormData = {
  userName: '',
  password: '',
  isMarried: false,
  spouseName: '',
};
export default function LoginForm() {
  const [formData, setFormData] = useState(initialFormData);

  const handleFormField = (event) => {
    const { value, name, checked, type } = event.target;

    const valueForSubmit = type === 'checkbox' ? checked : value;

    setFormData((previousState) => ({
      ...previousState,
      [name]: valueForSubmit,
    }));
  };

  const handleSubmit = () => {
    console.log(formData);
  };

  return (
    <>
      <form>
        <label>
          UserName
          <input
            value={formData.userName}
            name="userName"
            onChange={handleFormField}
            type="text"
            placeholder="enter username"
          />
        </label>
        <label>
          Password
          <input
            value={formData.password}
            name="password"
            onChange={handleFormField}
            type="password"
            placeholder="enter pass"
          />
        </label>
        <label>
          Married?
          <input
            value={formData.isMarried}
            onChange={handleFormField}
            type="checkbox"
            name="isMarried"
          />
        </label>

        {formData.isMarried && (
          <label>
            Spouse Name
            <input
              value={formData.spouseName}
              onChange={handleFormField}
              type="text"
              name="spouseName"
            />
          </label>
        )}
        <button onClick={handleSubmit} type="button">
          Send Data
        </button>
      </form>
    </>
  );
}
