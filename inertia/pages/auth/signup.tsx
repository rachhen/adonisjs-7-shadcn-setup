import { Form } from '@adonisjs/inertia/react'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Field, FieldError, FieldLabel } from '~/components/ui/field'
import { Input } from '~/components/ui/input'
import { Spinner } from '~/components/ui/spinner'

export default function Signup() {
  return (
    <div className="max-w-sm mx-auto py-8 flex justify-center flex-col min-h-screen">
      <Card>
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
          <CardDescription>Enter your details below to create your account.</CardDescription>
        </CardHeader>

        <CardContent>
          <Form route="new_account.store">
            {({ errors, processing }) => (
              <div className="space-y-6">
                <Field>
                  <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                  <Input
                    type="text"
                    name="fullName"
                    id="fullName"
                    data-invalid={errors.fullName ? 'true' : undefined}
                  />
                  {errors.fullName && <FieldError errors={[{ message: errors.fullName }]} />}
                </Field>

                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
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
                    autoComplete="new-password"
                    data-invalid={errors.password ? 'true' : undefined}
                  />
                  {errors.password && <FieldError errors={[{ message: errors.password }]} />}
                </Field>

                <Field>
                  <FieldLabel htmlFor="passwordConfirmation">Confirm password</FieldLabel>
                  <Input
                    type="password"
                    name="passwordConfirmation"
                    id="passwordConfirmation"
                    autoComplete="new-password"
                    data-invalid={errors.passwordConfirmation ? 'true' : undefined}
                  />
                  {errors.passwordConfirmation && (
                    <FieldError errors={[{ message: errors.passwordConfirmation }]} />
                  )}
                </Field>

                <div>
                  <Button type="submit" disabled={processing}>
                    {processing && <Spinner />}
                    Sign up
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
