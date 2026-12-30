/** 화면 전체의 Enter 제출. 버튼, 링크, 줄바꿈처럼 Enter를 직접 쓰는 요소는 제외 */
export const isSubmitKey = (e: KeyboardEvent) =>
    e.key === "Enter"
    && !e.repeat
    && !e.defaultPrevented
    && !(e.target instanceof Element && e.target.closest("a, button, textarea"));
