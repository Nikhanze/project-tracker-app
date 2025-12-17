/**
 * Formats a number as Indian Currency (INR).
 * @param {number} amount - The amount to format.
 * @returns {string} - The formatted string (e.g., "₹ 1,00,000.00").
 */
export const formatINR = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};
