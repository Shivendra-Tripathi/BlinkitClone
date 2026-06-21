import React from "react";
import Card from "./Card";


export default function FeaturedCards() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-3 gap-4">

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFQY9zVRdQxl42m9Cxn1-OsuOCu7kLlG2QZ4giNYTUFg&s=10"
          title="Vegetables"
          description="See all the freshly available vegetables."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFqnN_O_1-2JLjRz5MrCCXu042tQaKi416YFAxDHoIVA&s"
          title="Grocery"
          description="Buy Grocery at lowest price."
        />

        <Card
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-t2d5qvZmzSMiskOc-Xio1k-IE_eHhS-cLHtIBkhLSw&s=10"
          title="Electric Appliances"
          description="See latest devices."
        />

      </div>
    </div>
  );
}