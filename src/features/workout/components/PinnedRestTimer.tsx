import { View } from "react-native";
import {
  RestTimerBar,
  type RestTimerBarProps,
} from "@/components/shared/RestTimerBar";

/** Anchors the countdown above the scrolling list so it never scrolls away. */
export const PinnedRestTimer = (props: RestTimerBarProps) => (
  <View className="px-5 pt-4">
    <RestTimerBar {...props} />
  </View>
);
