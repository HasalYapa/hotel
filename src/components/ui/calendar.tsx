"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
    className,
    classNames,
    showOutsideDays = true,
    components: userComponents,
    ...props
}: CalendarProps) {
    const defaultClassNames = {
        months: "relative flex flex-col sm:flex-row gap-4",
        month: "w-full",
        month_caption: "relative mx-10 mb-1 flex h-9 items-center justify-center z-20",
        caption_label: "text-sm font-display font-medium text-white tracking-widest",
        nav: "absolute top-0 flex w-full justify-between z-10",
        button_previous: cn(
            buttonVariants({ variant: "ghost" }),
            "size-9 text-gray-400 hover:text-primary p-0 bg-transparent"
        ),
        button_next: cn(
            buttonVariants({ variant: "ghost" }),
            "size-9 text-gray-400 hover:text-primary p-0 bg-transparent"
        ),
        weekday: "size-9 p-0 text-[10px] font-sans font-medium text-gray-500 uppercase tracking-widest",
        day_button: cn(
            "relative flex size-9 items-center justify-center whitespace-nowrap rounded-full p-0 text-gray-300 outline-none transition-all duration-200",
            "hover:bg-primary/20 hover:text-primary focus:bg-primary/20 focus:text-primary",
            "group-data-[selected]:bg-primary group-data-[selected]:text-black group-data-[selected]:font-bold group-data-[selected]:hover:bg-primary group-data-[selected]:hover:text-black"
        ),
        day: "group size-9 px-0 text-sm",
        range_start: "range-start",
        range_end: "range-end",
        range_middle: "range-middle",
        today: "relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full group-data-[selected]:after:bg-black",
        outside: "text-gray-700 opacity-50",
        disabled: "text-gray-700 opacity-20 cursor-not-allowed",
        hidden: "invisible",
    };

    const mergedClassNames: any = { ...defaultClassNames, ...classNames };

    const defaultComponents = {
        Chevron: (props: any) => {
            if (props.orientation === "left") {
                return <ChevronLeft size={16} strokeWidth={2} {...props} aria-hidden="true" />;
            }
            return <ChevronRight size={16} strokeWidth={2} {...props} aria-hidden="true" />;
        },
    };

    const mergedComponents = {
        ...defaultComponents,
        ...userComponents,
    };

    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            className={cn("w-fit", className)}
            classNames={mergedClassNames}
            components={mergedComponents}
            {...props}
        />
    );
}
Calendar.displayName = "Calendar";

export { Calendar };
