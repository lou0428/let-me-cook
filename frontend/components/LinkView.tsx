import { Href, useRouter } from "expo-router";
import { TouchableOpacity, TouchableOpacityProps } from "react-native";

interface Props extends Omit<TouchableOpacityProps, "onPress"> {
  href: Href;
}

/**
 * A TouchableOpacity that goes to the href when clicked
 */
export default function LinkView({ href, children, ...rest }: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => router.push(href)} {...rest}>
      {children}
    </TouchableOpacity>
  );
}
