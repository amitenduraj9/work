"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import { differentiateExpression, integrateExpression } from "@/app/actions";

const formSchema = z.object({
  expression: z.string().min(1, {
    message: "Please enter an expression.",
  }),
});

type CalculusResult = {
  type: "Derivative" | "Integral";
  result: string;
};

export default function CalculusCalculator() {
  const [loading, setLoading] = useState(false);
  const [calculusResult, setCalculusResult] = useState<CalculusResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      expression: "",
    },
  });

  const handleAction = async (action: "differentiate" | "integrate") => {
    const values = form.getValues();
    const validation = formSchema.safeParse(values);
    if (!validation.success) {
      form.trigger();
      return;
    }

    setLoading(true);
    setError(null);
    setCalculusResult(null);

    try {
      let result;
      if (action === "differentiate") {
        result = await differentiateExpression(values.expression);
        setCalculusResult({ type: "Derivative", result });
      } else {
        result = await integrateExpression(values.expression);
        setCalculusResult({ type: "Integral", result });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-2 border-dashed">
      <CardHeader>
        <CardTitle>Calculus Engine</CardTitle>
        <CardDescription>
          Enter a function of x. E.g., <code>x^2 + 2*x - 5</code>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form className="space-y-4">
            <FormField
              control={form.control}
              name="expression"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Function f(x)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., sin(x^3)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-2">
              <Button type="button" onClick={() => handleAction("differentiate")} disabled={loading} className="flex-1">
                Differentiate (d/dx)
              </Button>
              <Button type="button" onClick={() => handleAction("integrate")} disabled={loading} className="flex-1" variant="outline">
                Integrate (∫ dx)
              </Button>
            </div>
          </form>
        </Form>

        {loading && (
          <div className="space-y-2 pt-4">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-8 w-full" />
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {calculusResult && (
          <Alert className="mt-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>{calculusResult.type} Result</AlertTitle>
            <AlertDescription className="font-mono text-lg">{calculusResult.result}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
