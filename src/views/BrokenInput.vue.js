import { ref } from 'vue';
const attendees = ref([
    { id: 103, name: 'Input 1' }
]);
const removePerson = (index) => {
    attendees.value.splice(index, 1);
};
const addPersonTop = () => {
    const newId = Date.now();
    attendees.value.unshift({
        id: newId,
        name: `Input ${attendees.value.length + 1}`
    });
};
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['remove-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['add-btn']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.addPersonTop) },
    ...{ class: "add-btn" },
});
/** @type {__VLS_StyleScopedClasses['add-btn']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.ul, __VLS_intrinsics.ul)({
    ...{ class: "attendee-list" },
});
/** @type {__VLS_StyleScopedClasses['attendee-list']} */ ;
for (const [person, index] of __VLS_vFor((__VLS_ctx.attendees))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.li, __VLS_intrinsics.li)({
        key: (person.id),
        ...{ class: "attendee-item" },
    });
    /** @type {__VLS_StyleScopedClasses['attendee-item']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({
        ...{ class: "attendee-name" },
    });
    /** @type {__VLS_StyleScopedClasses['attendee-name']} */ ;
    (person.name);
    __VLS_asFunctionalElement1(__VLS_intrinsics.input)({
        type: "text",
        placeholder: "Notes...",
        ...{ class: "note-input" },
    });
    /** @type {__VLS_StyleScopedClasses['note-input']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.removePerson(index);
                // @ts-ignore
                [addPersonTop, attendees, removePerson,];
            } },
        ...{ class: "remove-btn" },
    });
    /** @type {__VLS_StyleScopedClasses['remove-btn']} */ ;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
