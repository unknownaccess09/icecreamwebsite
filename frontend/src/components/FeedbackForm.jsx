import { useState } from 'react';
import StarRating from './StarRating';

const FLAVORS = ['Vanilla', 'Chocolate', 'Strawberry', 'Mango', 'Butterscotch', 'Other'];
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function FeedbackForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    rating: 0,
    flavor: '',
    comment: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const newErrors = {};

    if (formData.rating === 0) {
      newErrors.rating = 'Please select a rating';
    }

    if (!formData.flavor) {
      newErrors.flavor = 'Please pick your favorite flavor';
    }

    if (!formData.comment.trim()) {
      newErrors.comment = 'Please leave a comment';
    } else if (formData.comment.trim().length < 5) {
      newErrors.comment = 'Comment must be at least 5 characters';
    } else if (formData.comment.trim().length > 500) {
      newErrors.comment = 'Comment must be 500 characters or fewer';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleRatingChange = (rating) => {
    setFormData((prev) => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors((prev) => ({ ...prev, rating: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim() || undefined,
          contact: formData.contact.trim() || undefined,
          rating: formData.rating,
          flavor: formData.flavor,
          comment: formData.comment.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle validation errors from server
        if (data.errors && Array.isArray(data.errors)) {
          const serverErrors = {};
          data.errors.forEach((err) => {
            serverErrors[err.field] = err.message;
          });
          setErrors(serverErrors);
        } else {
          setServerError(data.message || 'Something went wrong. Please try again.');
        }
        return;
      }

      onSuccess(data);
    } catch (err) {
      setServerError('Unable to connect to the server. Please check your internet connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id="feedback-form"
      onSubmit={handleSubmit}
      className="glass-card p-6 md:p-10 animate-fade-in-up"
      noValidate
    >
      {/* Form header */}
      <div className="text-center mb-8">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-chocolate-dark mb-2">
          How was your visit? 🍧
        </h2>
        <p className="font-body text-chocolate/60 text-sm md:text-base">
          Your feedback helps us scoop up even better experiences!
        </p>
      </div>

      {/* Server error banner */}
      {serverError && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 border-2 border-red-200 text-red-700 text-sm font-body animate-scale-in">
          <div className="flex items-center gap-2">
            <span className="text-lg">😟</span>
            <span>{serverError}</span>
          </div>
        </div>
      )}

      {/* Name field */}
      <div className="mb-5">
        <label htmlFor="feedback-name" className="block font-heading font-semibold text-chocolate mb-1.5 text-sm">
          Your Name <span className="text-chocolate/40 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          id="feedback-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Sarah"
          className="fancy-input"
          maxLength={100}
        />
      </div>

      {/* Contact field */}
      <div className="mb-5">
        <label htmlFor="feedback-contact" className="block font-heading font-semibold text-chocolate mb-1.5 text-sm">
          Email or Phone <span className="text-chocolate/40 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          id="feedback-contact"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          placeholder="e.g. sarah@email.com"
          className="fancy-input"
          maxLength={100}
        />
      </div>

      {/* Star Rating */}
      <div className="mb-5">
        <label className="block font-heading font-semibold text-chocolate mb-2 text-sm text-center">
          Rate Your Experience <span className="text-cherry">*</span>
        </label>
        <StarRating value={formData.rating} onChange={handleRatingChange} />
        {errors.rating && (
          <p className="text-cherry text-sm text-center mt-1 animate-fade-in">{errors.rating}</p>
        )}
      </div>

      {/* Favorite Flavor */}
      <div className="mb-5">
        <label htmlFor="feedback-flavor" className="block font-heading font-semibold text-chocolate mb-1.5 text-sm">
          Favorite Flavor <span className="text-cherry">*</span>
        </label>
        <select
          id="feedback-flavor"
          name="flavor"
          value={formData.flavor}
          onChange={handleChange}
          className={`fancy-select ${!formData.flavor ? 'text-chocolate/40' : ''}`}
        >
          <option value="" disabled>Pick your favorite flavor...</option>
          {FLAVORS.map((flavor) => (
            <option key={flavor} value={flavor}>
              {flavor === 'Vanilla' && '🍦 '}
              {flavor === 'Chocolate' && '🍫 '}
              {flavor === 'Strawberry' && '🍓 '}
              {flavor === 'Mango' && '🥭 '}
              {flavor === 'Butterscotch' && '🍯 '}
              {flavor === 'Other' && '🌈 '}
              {flavor}
            </option>
          ))}
        </select>
        {errors.flavor && (
          <p className="text-cherry text-sm mt-1 animate-fade-in">{errors.flavor}</p>
        )}
      </div>

      {/* Comments */}
      <div className="mb-8">
        <label htmlFor="feedback-comment" className="block font-heading font-semibold text-chocolate mb-1.5 text-sm">
          Your Feedback <span className="text-cherry">*</span>
        </label>
        <textarea
          id="feedback-comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Tell us what you loved (or what we can improve)..."
          className="fancy-textarea"
          maxLength={500}
          rows={4}
        />
        <div className="flex justify-between items-center mt-1">
          {errors.comment ? (
            <p className="text-cherry text-sm animate-fade-in">{errors.comment}</p>
          ) : (
            <span />
          )}
          <span className={`text-xs font-body ${formData.comment.length > 450 ? 'text-cherry' : 'text-chocolate/40'}`}>
            {formData.comment.length}/500
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        id="feedback-submit"
        disabled={isSubmitting}
        className="btn-primary w-full text-xl"
      >
        {isSubmitting ? (
          <>
            <div className="spinner" />
            Sending...
          </>
        ) : (
          <>🍦 Submit Feedback</>
        )}
      </button>

      <p className="text-center text-xs text-chocolate/40 mt-4 font-body">
        Fields marked with <span className="text-cherry">*</span> are required
      </p>
    </form>
  );
}
