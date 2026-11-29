import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Select } from "./Select";

const OPTIONS = [
  { value: "title", label: "제목" },
  { value: "person", label: "저자명" },
  { value: "publisher", label: "출판사" },
] as const;

function setup(value: (typeof OPTIONS)[number]["value"] = "title") {
  const onChange = vi.fn();
  render(<Select label="검색 조건" options={OPTIONS} value={value} onChange={onChange} />);

  return {
    user: userEvent.setup(),
    onChange,
    trigger: screen.getByRole("combobox", { name: "검색 조건" }),
  };
}

describe("Select", () => {
  it("선택된 값은 트리거에, 나머지 옵션만 목록에 보인다", async () => {
    const { user, trigger } = setup();

    await user.click(trigger);

    expect(trigger).toHaveTextContent("제목");
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "저자명",
      "출판사",
    ]);
  });

  it("옵션을 누르면 값을 알리고 목록을 닫는다", async () => {
    const { user, trigger, onChange } = setup();

    await user.click(trigger);
    await user.click(screen.getByRole("option", { name: "출판사" }));

    expect(onChange).toHaveBeenCalledWith("publisher");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("방향키와 Enter로 고를 수 있다", async () => {
    const { user, trigger, onChange } = setup();

    trigger.focus();
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");

    expect(onChange).toHaveBeenCalledWith("publisher");
  });

  it("고를 다른 옵션이 없으면 눌러도 목록을 열지 않는다", async () => {
    const user = userEvent.setup();
    render(<Select label="검색 조건" options={[OPTIONS[0]]} value="title" onChange={vi.fn()} />);
    const trigger = screen.getByRole("combobox", { name: "검색 조건" });

    await user.click(trigger);
    await user.keyboard("{ArrowDown}{Enter}");

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("Escape와 바깥 클릭으로 닫힌다", async () => {
    const { user, trigger } = setup();

    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    await user.click(trigger);
    await user.click(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
