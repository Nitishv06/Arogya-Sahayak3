import { pharmacyData } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const StockBadge = ({ stock }: { stock: string }) => {
    if (stock === 'In Stock') {
        return <Badge className="bg-green-100 text-green-800 border-green-200">In Stock</Badge>
    }
    if (stock === 'Low Stock') {
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Low Stock</Badge>
    }
    return <Badge variant="destructive">Out of Stock</Badge>
}

export default function PharmacyPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary">
          Medicine Availability
        </h1>
        <p className="text-muted-foreground">
          Check real-time stock levels at nearby pharmacies.
        </p>
      </div>

      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search for a medicine (e.g., Paracetamol)" className="pl-10 text-base" />
          <Button className="absolute right-1 top-1/2 -translate-y-1/2 h-8" size="sm">Search</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Results for "Paracetamol"</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pharmacyData.map((pharmacy) => (
              <div key={pharmacy.id} className="p-4 border rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="font-semibold">{pharmacy.name}</p>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{pharmacy.distance} away</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <StockBadge stock={pharmacy.stock} />
                  <Button variant="outline" size="sm">Get Directions</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
