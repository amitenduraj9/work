import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import BasicCalculator from "@/components/calculator/basic-calculator";
import CalculusCalculator from "@/components/calculator/calculus-calculator";
import ConversionCalculator from "@/components/calculator/conversion-calculator";
import { Calculator } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2">
            <Calculator className="h-8 w-8 text-primary" />
            <CardTitle className="text-4xl font-headline font-bold text-primary">CalcNext</CardTitle>
          </div>
          <CardDescription>Your all-in-one calculation powerhouse</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="calculator" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="calculator">Calculator</TabsTrigger>
              <TabsTrigger value="calculus">Calculus</TabsTrigger>
              <TabsTrigger value="convert">Convert</TabsTrigger>
            </TabsList>
            <TabsContent value="calculator" className="mt-4">
              <BasicCalculator />
            </TabsContent>
            <TabsContent value="calculus" className="mt-4">
              <CalculusCalculator />
            </TabsContent>
            <TabsContent value="convert" className="mt-4">
              <ConversionCalculator />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}
