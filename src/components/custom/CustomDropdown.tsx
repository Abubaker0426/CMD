import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "../ui/select";
import { DropdownOption, CustomDropdownProps } from '../../types/dropdown'

export function CustomDropdown({
  value,
  onValueChange,
  options: propOptions = [],
  dummyOptions = [],
  useDummyData = true,
  fetchOptions,
  placeholder = "Select option",
  className = "",
  triggerClassName = "",
  loading: externalLoading = false,
  disabled = false,           // ← destructure it
}: CustomDropdownProps) {
  const [options, setOptions] = useState<DropdownOption[]>(
    useDummyData ? dummyOptions : propOptions
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!useDummyData && fetchOptions) {
      setLoading(true);
      fetchOptions()
        .then(data => setOptions(data))
        .catch(error => console.error("Error fetching options:", error))
        .finally(() => setLoading(false));
    }
  }, [useDummyData, fetchOptions]);

  useEffect(() => {
    if (useDummyData) {
      setOptions(dummyOptions);
    }
  }, [useDummyData, dummyOptions]);

  const isLoading = loading || externalLoading;

  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      disabled={isLoading || disabled}   // ← use it here
    >
      <SelectTrigger
        className={`border-gray-300 rounded ${triggerClassName} ${disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed opacity-70' : ''
          }`}
      >
        <SelectValue placeholder={isLoading ? "Loading..." : placeholder} />
      </SelectTrigger>
      <SelectContent className={className}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}