const numberFormatter = new Intl.NumberFormat("ko-KR");

/** 세 자리마다 쉼표를 넣은 숫자 */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}
