import { NextResponse } from 'next/server';
import stripe from '@/lib/stripe';

export async function POST(request) {
    try {
        const { priceId, creatorName } = await request.json();

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `Subscription to ${creatorName}`,
                            description: 'Exclusive access to premium British content.',
                        },
                        unit_amount: 1999, // $19.99
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.NEXTAUTH_URL}/showcase?success=true`,
            cancel_url: `${process.env.NEXTAUTH_URL}/showcase?canceled=true`,
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('Stripe Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
