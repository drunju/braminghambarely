import Stripe from 'stripe';

const key = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder';
const stripe = new Stripe(key, {
    apiVersion: '2023-10-16',
});

export default stripe;
