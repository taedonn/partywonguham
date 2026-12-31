export const formatTime = (hour: number) => `${hour % 24 < 12 ? "오전" : "오후"} ${hour % 12 || 12}시`;

export const formatDate = (date: Date) => date.toLocaleDateString("ko", { month: "long", day: "numeric", weekday: "short" });
