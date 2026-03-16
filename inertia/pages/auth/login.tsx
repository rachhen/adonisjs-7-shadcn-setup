import { Form } from '@adonisjs/inertia/react'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Field, FieldError, FieldLabel } from '~/components/ui/field'
import { Input } from '~/components/ui/input'
import { Spinner } from '~/components/ui/spinner'

export default function Login() {
  return (
    <div className="max-w-sm mx-auto py-8 flex justify-center flex-col min-h-screen">
      <Card>
        <CardHeader>
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>
            Please enter your email and password to login to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form route="session.store">
            {({ errors, processing }) => (
              <div className="space-y-6">
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="username"
                    data-invalid={errors.email ? 'true' : undefined}
                  />
                  {errors.email && <FieldError errors={[{ message: errors.email }]} />}
                </Field>

                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    type="password"
                    name="password"
                    id="password"
                    autoComplete="current-password"
                    data-invalid={errors.password ? 'true' : undefined}
                  />
                  {errors.password && <FieldError errors={[{ message: errors.password }]} />}
                </Field>

                <div>
                  <Button type="submit" className="button" disabled={processing}>
                    {processing && <Spinner />}
                    Login
                  </Button>
                </div>
              </div>
            )}
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
