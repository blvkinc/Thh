import React from 'react';
import { AlertCircle } from 'lucide-react';
import './FormField.css';

const FormField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  error,
  helperText,
  options = [],
  rows = 3,
  className = '',
  icon: Icon,
  ...props
}) => {
  const fieldId = `field-${name}`;
  const hasError = !!error;

  const renderInput = () => {
    const baseProps = {
      id: fieldId,
      name,
      value: value || '',
      onChange,
      onBlur,
      placeholder,
      required,
      disabled,
      className: `form-input ${hasError ? 'error' : ''} ${Icon ? 'with-icon' : ''}`,
      ...props
    };

    switch (type) {
      case 'textarea':
        return <textarea {...baseProps} rows={rows} />;
      
      case 'select':
        return (
          <select {...baseProps}>
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      case 'checkbox':
        return (
          <div className="checkbox-wrapper">
            <input
              {...baseProps}
              type="checkbox"
              checked={value || false}
              className="form-checkbox"
            />
            <span className="checkbox-label">{label}</span>
          </div>
        );
      
      case 'radio':
        return (
          <div className="radio-group">
            {options.map((option) => (
              <label key={option.value} className="radio-wrapper">
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={value === option.value}
                  onChange={onChange}
                  disabled={disabled}
                  className="form-radio"
                />
                <span className="radio-label">{option.label}</span>
              </label>
            ))}
          </div>
        );
      
      default:
        return <input {...baseProps} type={type} />;
    }
  };

  if (type === 'checkbox') {
    return (
      <div className={`form-field checkbox-field ${className}`}>
        {renderInput()}
        {hasError && (
          <div className="field-error">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
        {helperText && !hasError && (
          <div className="field-helper">{helperText}</div>
        )}
      </div>
    );
  }

  return (
    <div className={`form-field ${className}`}>
      {label && type !== 'radio' && (
        <label htmlFor={fieldId} className="field-label">
          {label}
          {required && <span className="required-indicator">*</span>}
        </label>
      )}
      
      <div className="input-wrapper">
        {Icon && (
          <div className="input-icon">
            <Icon size={20} />
          </div>
        )}
        {renderInput()}
      </div>
      
      {hasError && (
        <div className="field-error">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}
      
      {helperText && !hasError && (
        <div className="field-helper">{helperText}</div>
      )}
    </div>
  );
};

export default FormField;