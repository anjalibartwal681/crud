import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { userFormFields } from "../config/formConfig.js";

const UserForm = ({ onSubmit, defaultValues, onCancel }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      const emptyValues = userFormFields.reduce((acc, field) => {
        acc[field.name] = "";
        return acc;
      }, {});
      reset(emptyValues);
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
              required: field.required
                ? `${field.label} is required`
                : false,
              ...(field.type === "email" && {
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              }),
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
