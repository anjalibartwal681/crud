import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { userFormFields } from "../config/formConfig";

const UserForm = ({ onSubmit, defaultValues, onCancel }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // ✅ IMPORTANT FIX
  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
      });
    }
  }, [defaultValues, reset]);

  return (
    <form
      onSubmit={handleSubmit((data) => {
        onSubmit(data);
        reset();
      })}
      className="form"
    >
      <h2>{defaultValues ? "Edit User" : "Add User"}</h2>

      {userFormFields.map((field) => (
        <div key={field.name} className="form-group">
          <label>{field.label}</label>

          <input
            type={field.type}
            {...register(field.name, {
              required: `${field.label} is required`,
            })}
          />

          {errors[field.name] && (
            <p className="error">
              {errors[field.name].message}
            </p>
          )}
        </div>
      ))}

      <div className="button-group">
        <button type="submit">
          {defaultValues ? "Update" : "Create"}
        </button>

        {defaultValues && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;
