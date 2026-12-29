import { useSearchParams } from 'react-router-dom';
import { parseFilters, toSearchParams } from '../utilis/productUtils';

export default function useProductFilters() {
  const [params, setParams] = useSearchParams();
  const filters = parseFilters(params);

  const apply = (changes) => setParams(toSearchParams({ ...filters, page: 1, ...changes }));

  const toggle = (key, value) => {
    const list = filters[key];
    apply({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
  };

  const clearAll = () =>
    setParams(toSearchParams({ ...parseFilters(new URLSearchParams()), sort: filters.sort }));

  return { filters, queryString: params.toString(), apply, toggle, clearAll };
}