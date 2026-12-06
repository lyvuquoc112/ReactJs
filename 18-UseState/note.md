# useState hook

### Dùng khi nào?

Khi muốn dữ liệu thay đỏi thì giao diện tự động được cập nhật (render lại theo dữ liệu)

### Cách dùng

```jsx
import {useState} form 'react'
function Component(){
    const[state, setState] = useState(initState)
    ...
}
```
### Lưu ý
- Component được re0render sau khi `setState`
- Initial state chỉ dùng cho lần đầu
- Set state với callback?
- Initial state với callback?
- Set state là thay thế state bằng giá trị mới
