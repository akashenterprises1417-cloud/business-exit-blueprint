import 'server-only'

import {
  Client,
  Environment,
  OrdersController,
} from '@paypal/paypal-server-sdk'

let ordersController: OrdersController | undefined

export function getPayPalOrdersController(): OrdersController {
  if (ordersController) {
    return ordersController
  }

  const mode = process.env.PAYPAL_MODE?.trim().toLowerCase()

  if (mode !== 'sandbox' && mode !== 'test') {
    throw new Error('PayPal must be configured in Sandbox mode.')
  }

  const clientId = process.env.PAYPAL_CLIENT_ID?.trim()
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET?.trim()

  if (!clientId || !clientSecret) {
    throw new Error('PayPal Sandbox credentials are missing.')
  }

  const client = new Client({
    environment: Environment.Sandbox,
    clientCredentialsAuthCredentials: {
      oAuthClientId: clientId,
      oAuthClientSecret: clientSecret,
    },
  })

  ordersController = new OrdersController(client)

  return ordersController
}
