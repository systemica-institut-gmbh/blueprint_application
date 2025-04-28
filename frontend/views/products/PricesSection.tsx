import TextInput from "@blueprint/frontend/components/textInput/textInput";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";
import { IPrice } from "@blueprint/shared/interfaces/product/productInterface";

// Define a more flexible type for prices

interface PricesSectionProps {
  prices: IPrice[];
  onPriceChange: (
    index: number,
    field: keyof IPrice,
    value: number | Date | null | string
  ) => void;
  onRemovePrice: (index: number) => void;
  onAddPrice: () => void;
  showRemoveButton?: boolean;
}

const PricesSection = ({
  prices,
  onPriceChange,
  onRemovePrice,
  onAddPrice,
  showRemoveButton = true,
}: PricesSectionProps) => {
  // Helper function to format date for the date picker
  const handleDateChange = (
    index: number,
    field: "startedAt" | "endedAt",
    date: string | null
  ) => {
    // Convert string date to Date object if not null
    const dateObject = date ? date : null;
    onPriceChange(index, field, dateObject);
  };

  return (
    <div>
      <div className="space-y-4">
        {(prices || []).map((price, index) => (
          <div key={index} className="border border-gray-300 p-4">
            <div className="grid grid-cols-3 gap-2">
              <TextInput
                type="number"
                label="Price"
                value={price.price}
                onChange={(e) =>
                  onPriceChange(index, "price", Number(e.target.value))
                }
              />
              <TextInput
                type="number"
                label="Extended Price"
                value={price.extendedPrice}
                onChange={(e) =>
                  onPriceChange(index, "extendedPrice", Number(e.target.value))
                }
              />
              <TextInput
                type="number"
                label="Discount"
                value={price.discount}
                onChange={(e) =>
                  onPriceChange(index, "discount", Number(e.target.value))
                }
              />
              <TextInput
                type="number"
                label="VAT"
                value={price.vat}
                onChange={(e) =>
                  onPriceChange(index, "vat", Number(e.target.value))
                }
              />
              <TextInput
                type="number"
                label="Cycles"
                value={price.cycles}
                onChange={(e) =>
                  onPriceChange(index, "cycles", Number(e.target.value))
                }
              />
              <SingleDatePicker
                label="Start Date"
                value={price.startedAt}
                onDateChange={(date) =>
                  handleDateChange(index, "startedAt", date)
                }
              />
              <SingleDatePicker
                label="End Date"
                value={price.endedAt || null}
                onDateChange={(date) =>
                  handleDateChange(index, "endedAt", date)
                }
              />
              {showRemoveButton && prices.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemovePrice(index)}
                  className="inline-flex items-center border border-gray-300 bg-white px-3 py-2"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onAddPrice}
        className="inline-flex items-center border border-gray-300 bg-white px-3 py-2 mt-4"
      >
        Add Price
      </button>
    </div>
  );
};

export default PricesSection;
