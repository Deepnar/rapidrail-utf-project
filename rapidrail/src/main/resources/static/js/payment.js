// Razorpay Payment Integration for RapidRail Vault

// Get current logged-in user ID
function getCurrentUserId() {
    const userIdStr = localStorage.getItem('userId');
    return userIdStr ? parseInt(userIdStr) : null;
}

// Initialize add money modal
function initializeVaultModule() {
    const addMoneyBtn = document.getElementById('addMoneyBtn');
    const vaultModal = document.getElementById('vaultModal');
    const closeBtn = document.querySelector('.vault-close');
    const paymentForm = document.getElementById('paymentForm');

    if (addMoneyBtn) {
        addMoneyBtn.addEventListener('click', openVaultModal);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeVaultModal);
    }

    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePaymentSubmit);
    }

    // Close modal when clicking outside
    if (vaultModal) {
        window.addEventListener('click', function (event) {
            if (event.target === vaultModal) {
                closeVaultModal();
            }
        });
    }
}

// Open vault/add money modal
function openVaultModal() {
    const vaultModal = document.getElementById('vaultModal');
    if (vaultModal) {
        vaultModal.style.display = 'block';
    }
}

// Close vault modal
function closeVaultModal() {
    const vaultModal = document.getElementById('vaultModal');
    if (vaultModal) {
        vaultModal.style.display = 'none';
    }
    // Reset form
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.reset();
    }
}

// Handle payment form submission
async function handlePaymentSubmit(e) {
    e.preventDefault();

    const userId = getCurrentUserId();
    if (!userId) {
        showAlert('Please login first', 'error');
        return;
    }

    const amountInput = document.getElementById('amountInput');
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
        showAlert('Please enter a valid amount', 'error');
        return;
    }

    try {
        // Show loading state
        const submitBtn = document.querySelector('.vault-submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';

        // Step 1: Initiate payment
        const initiateResponse = await fetch('/api/payments/initiate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId: userId,
                amount: amount,
            }),
        });

        const initiateData = await initiateResponse.json();

        if (!initiateData.success) {
            throw new Error(initiateData.message || 'Failed to initiate payment');
        }

        console.log('Payment initiated:', initiateData);

        // Step 2: Open Razorpay checkout
        const options = {
            key: initiateData.keyId, // Your Razorpay Key ID
            amount: amount * 100, // Amount in paise
            currency: 'INR',
            name: 'RapidRail',
            description: `Add ₹${amount} to your vault`,
            order_id: initiateData.orderId,
            handler: function (response) {
                handlePaymentSuccess(response, amount);
            },
            prefill: {
                email: localStorage.getItem('userEmail') || '',
                contact: localStorage.getItem('userPhone') || '',
            },
            theme: {
                color: '#3399cc',
            },
            modal: {
                ondismiss: function () {
                    showAlert('Payment cancelled', 'info');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                },
            },
        };

        const razorpay = new Razorpay(options);
        razorpay.open();

    } catch (error) {
        console.error('Error:', error);
        showAlert(error.message || 'Failed to process payment', 'error');
        const submitBtn = document.querySelector('.vault-submit-btn');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Add Money';
    }
}

// Handle successful payment
async function handlePaymentSuccess(response, amount) {
    try {
        console.log('Payment response:', response);

        // Step 3: Verify payment on backend
        const verifyResponse = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
            }),
        });

        const verifyData = await verifyResponse.json();

        if (verifyData.success) {
            showAlert(
                `✓ Payment successful! ₹${amount} added to your vault`,
                'success'
            );
            closeVaultModal();

            // Update user balance in UI
            updateUserBalance();

            // Refresh payment history
            loadPaymentHistory();
        } else {
            throw new Error(verifyData.message || 'Payment verification failed');
        }

    } catch (error) {
        console.error('Verification error:', error);
        showAlert(
            'Payment completed but verification failed. Contact support.',
            'error'
        );
    }
}

// Update user balance display
async function updateUserBalance() {
    const userId = getCurrentUserId();
    if (!userId) return;

    try {
        const response = await fetch(`/api/users/${userId}`);
        const user = await response.json();

        // Update balance in UI
        const balanceElement = document.getElementById('userBalance');
        if (balanceElement) {
            balanceElement.textContent = `₹${user.balance.toFixed(2)}`;
        }
    } catch (error) {
        console.error('Failed to update balance:', error);
    }
}

// Load payment history
async function loadPaymentHistory() {
    const userId = getCurrentUserId();
    if (!userId) return;

    try {
        const response = await fetch(`/api/payments/history/${userId}`);
        const data = await response.json();

        if (data.success && data.payments) {
            displayPaymentHistory(data.payments);
        }
    } catch (error) {
        console.error('Failed to load payment history:', error);
    }
}

// Display payment history in table
function displayPaymentHistory(payments) {
    const tableBody = document.querySelector('#paymentHistoryTable tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    if (payments.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="5" style="text-align: center; padding: 20px;">No payments yet</td></tr>';
        return;
    }

    payments.forEach((payment) => {
        const row = document.createElement('tr');
        const statusClass = `status-${payment.status.toLowerCase()}`;

        row.innerHTML = `
            <td>${new Date(payment.createdAt).toLocaleDateString()}</td>
            <td>₹${payment.amount.toFixed(2)}</td>
            <td><span class="status-badge ${statusClass}">${payment.status}</span></td>
            <td>${payment.razorpayOrderId.substring(0, 15)}...</td>
            <td>
                <button class="btn-small" onclick="viewPaymentDetails('${payment.id}')">View</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// View payment details
function viewPaymentDetails(paymentId) {
    // You can implement a detailed view modal here
    showAlert(`Payment ID: ${paymentId}`, 'info');
}

// Show alert/notification
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        background-color: ${getAlertColor(type)};
        color: white;
        z-index: 10000;
        animation: slideIn 0.3s ease-in-out;
    `;

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 4000);
}

function getAlertColor(type) {
    const colors = {
        success: '#4caf50',
        error: '#f44336',
        info: '#2196f3',
    };
    return colors[type] || '#2196f3';
}

// Load Razorpay script
function loadRazorpayScript() {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Razorpay script'));
        document.body.appendChild(script);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', async function () {
    try {
        await loadRazorpayScript();
        initializeVaultModule();
        updateUserBalance();
        loadPaymentHistory();
    } catch (error) {
        console.error('Initialization error:', error);
        showAlert('Failed to initialize payment system', 'error');
    }
});

// CSS animation for alerts
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    .status-badge {
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 12px;
        font-weight: bold;
    }

    .status-completed {
        background-color: #4caf50;
        color: white;
    }

    .status-pending {
        background-color: #ff9800;
        color: white;
    }

    .status-failed {
        background-color: #f44336;
        color: white;
    }

    .btn-small {
        padding: 5px 10px;
        background-color: #3399cc;
        color: white;
        border: none;
        border-radius: 3px;
        cursor: pointer;
        font-size: 12px;
    }

    .btn-small:hover {
        background-color: #2980b9;
    }
`;
document.head.appendChild(style);
