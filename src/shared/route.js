import { useCallback, useEffect, useState } from "react";

// 주소의 # 뒤에 프로젝트 id를 적습니다. 예) #skope
const read = () => decodeURIComponent(location.hash).slice(1);

export default function useRoute() {
  const [id, set] = useState(read);
  useEffect(() => {
    const on = () => set(read());
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  const open = useCallback((next) => { location.hash = next; }, []);
  return [id, open];
}
