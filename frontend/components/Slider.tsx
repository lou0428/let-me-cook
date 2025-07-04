import { useCallback } from "react";
// Note it needs to be patched so that it works in modals
import RangeSlider from "react-native-sticky-range-slider";
import { SliderProps } from "react-native-sticky-range-slider/src/components/RangeSlider";

interface Props extends Omit<SliderProps, "onValueChanged"> {
  low: number; // make required
  high: number; // make required
  setLow: (value: number) => void;
  setHigh: (value: number) => void;
}

export default function Slider({ setLow, setHigh, ...rest }: Props) {
  // Taken from example on github page for react-native-sticky-range-slider
  const handleValueChange = useCallback((newLow: number, newHigh: number) => {
    setLow(newLow);
    setHigh(newHigh);
  }, []);

  return <RangeSlider {...rest} onValueChanged={handleValueChange} />;
}
