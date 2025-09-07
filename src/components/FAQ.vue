<template>
  <div class="faq-page container py-4">
    <h2 class="mb-3">Frequently Asked Questions - Women & Men Tailoring</h2>

    <!-- Controls -->
    <div class="row mb-3 align-items-center">
      <div class="col-md-5 mb-2 mb-md-0">
        <input
          v-model="query"
          @input="openAll = false"
          type="search"
          class="form-control"
          placeholder="Search for a question or keyword..."
        />
      </div>

      <div class="col-md-4 mb-2 mb-md-0">
        <div class="btn-group" role="group" aria-label="Tailoring type">
          <button
            type="button"
            :class="[
              'btn',
              filter === 'all' ? 'btn-primary' : 'btn-outline-primary',
            ]"
            @click="setFilter('all')"
          >
            All
          </button>
          <button
            type="button"
            :class="[
              'btn',
              filter === 'women' ? 'btn-primary' : 'btn-outline-primary',
            ]"
            @click="setFilter('women')"
          >
            Women
          </button>
          <button
            type="button"
            :class="[
              'btn',
              filter === 'men' ? 'btn-primary' : 'btn-outline-primary',
            ]"
            @click="setFilter('men')"
          >
            Men
          </button>
        </div>
      </div>

      <div class="col-md-3 text-md-end">
        <button class="btn btn-outline-secondary" @click="toggleOpenAll">
          {{ openAll ? "Collapse All" : "Expand All" }}
        </button>
      </div>
    </div>

    <!-- Categories -->
    <div class="mb-3">
      <small class="text-muted">Categories:</small>
      <div class="btn-group ms-2" role="group">
        <button
          v-for="cat in ['All Categories', ...categories]"
          :key="cat"
          @click="selectCategory(cat)"
          :class="[
            'btn btn-sm',
            activeCategory === cat
              ? 'btn-outline-primary active'
              : 'btn-outline-secondary',
          ]"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- FAQ List -->
    <div>
      <div v-if="filtered.length === 0" class="alert alert-warning">
        No results found for your search.
      </div>

      <div class="accordion" id="faqAccordion">
        <div
          v-for="(faq, index) in filtered"
          :key="faq.id"
          class="accordion-item"
        >
          <h2 class="accordion-header" :id="`heading-${faq.id}`">
            <button
              :class="['accordion-button', isOpen(faq.id) ? '' : 'collapsed']"
              type="button"
              @click="toggle(faq.id)"
              :aria-expanded="isOpen(faq.id)"
            >
              <div class="d-flex flex-column w-100">
                <div class="d-flex justify-content-between align-items-center">
                  <div>
                    <strong v-html="highlight(faq.question)"></strong>
                    <span class="badge bg-info text-dark ms-2">{{
                      faq.type === "women" ? "Women" : "Men"
                    }}</span>
                    <small class="text-muted ms-2">{{ faq.category }}</small>
                  </div>
                  <small class="text-muted">#{{ index + 1 }}</small>
                </div>
                <div class="text-muted" style="font-size: 0.9rem">
                  {{ faq.summary }}
                </div>
              </div>
            </button>
          </h2>
          <div
            :id="`collapse-${faq.id}`"
            class="accordion-collapse collapse"
            :class="isOpen(faq.id) ? 'show' : ''"
            :aria-labelledby="`heading-${faq.id}`"
            data-bs-parent="#faqAccordion"
          >
            <div class="accordion-body">
              <div v-html="formatAnswer(faq.answer)"></div>
              <hr />
              <div class="d-flex justify-content-between">
                <small class="text-muted"
                  >Last updated: {{ faq.updated }}</small
                >
                <div>
                  <small class="me-2">Category: {{ faq.category }}</small>
                  <small class="me-2"
                    >Level: {{ faq.level || "General" }}</small
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// FAQ Data: Edit or load from API as needed
const faqs = ref([
  {
    id: 1,
    type: "women",
    category: "Sizes",
    question: "How do I choose the right size for evening dresses?",
    summary:
      "Steps to measure bust, waist, and hips to select the correct size.",
    answer: `<p>Measure bust, waist, and hips with a flexible tape measure. Always follow the size guide of the brand or designer. For evening gowns, check the bust measurement first and then the length.</p><ul><li>Bust: around the fullest part.</li><li>Waist: at the narrowest point.</li><li>Hips: at the widest part.</li></ul>`,
    updated: "2025-07-02",
    level: "Advanced",
  },
  {
    id: 2,
    type: "men",
    category: "Delivery",
    question: "How long does it take to tailor a formal suit?",
    summary: "Usually between 7–21 working days depending on complexity.",
    answer:
      "<p>A formal suit typically takes 7 to 21 working days depending on design details, customization level, and fabric availability. Express service may be requested for an additional fee.</p>",
    updated: "2025-06-15",
    level: "General",
  },
  {
    id: 3,
    type: "women",
    category: "Prices",
    question: "Do you offer alterations after delivery?",
    summary: "Yes, small adjustments are free within 7 days for custom items.",
    answer:
      "<p>We provide free minor alterations within 7 days of receiving the product. Major adjustments may incur additional charges.</p>",
    updated: "2025-05-01",
    level: "General",
  },
  {
    id: 4,
    type: "men",
    category: "Fabrics",
    question: "What types of fabrics are available for suits?",
    summary: "Wool, blended cotton, and linen for warmer seasons.",
    answer:
      "<p>We provide a variety of fabrics: pure wool for formal occasions, wool blends for cost flexibility, and linen for summer. Ask for the care guide for each fabric.</p>",
    updated: "2025-02-10",
    level: "Intermediate",
  },
]);

const query = ref("");
const filter = ref("all");
const activeCategory = ref("All Categories");
const openAll = ref(false);
const opened = ref(new Set());

// Build categories list dynamically
const categories = computed(() => {
  const s = new Set();
  faqs.value.forEach((f) => s.add(f.category));
  return Array.from(s);
});

function setFilter(t) {
  filter.value = t;
}

function selectCategory(cat) {
  activeCategory.value = cat;
}

function normalize(str) {
  return (str || "").toString().trim().toLowerCase();
}

const filtered = computed(() => {
  const q = normalize(query.value);
  return faqs.value.filter((f) => {
    if (filter.value !== "all" && f.type !== filter.value) return false;
    if (
      activeCategory.value !== "All Categories" &&
      f.category !== activeCategory.value
    )
      return false;
    if (!q) return true;

    const hay = [f.question, f.summary, f.answer, f.category]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
});

function toggle(id) {
  if (opened.value.has(id)) opened.value.delete(id);
  else opened.value.add(id);
}

function isOpen(id) {
  if (openAll.value) return true;
  return opened.value.has(id);
}

function toggleOpenAll() {
  openAll.value = !openAll.value;
  if (!openAll.value) opened.value.clear();
}

// highlight search keyword in question
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return text.replace(/[&<>"']/g, (ch) => map[ch]);
}

function highlight(text) {
  const q = query.value.trim();
  if (!q) return escapeHtml(text);
  const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
  return escapeHtml(text).replace(re, (match) => `<mark>${match}</mark>`);
}

function formatAnswer(answer) {
  return answer;
}
</script>

<style scoped>
.faq-page .accordion-button {
  text-align: left;
}
.accordion-button strong {
  font-size: 1rem;
}
.mark {
  background: yellow;
}
</style>
