"use client";

import { useMemo, useState } from "react";

const styleOptions = [
  { label: "现代极简", value: "modern-minimal" },
  { label: "现代轻奢", value: "modern-luxe" },
  { label: "现代简约", value: "modern-simple" },
  { label: "现代混搭", value: "modern-eclectic" },
  { label: "当代艺术", value: "contemporary-art" },
  { label: "北欧", value: "scandinavian" },
  { label: "北欧极简", value: "scandi-minimal" },
  { label: "日式原木", value: "japanese-natural" },
  { label: "日式侘寂", value: "japanese-wabi-sabi" },
  { label: "新中式", value: "neo-chinese" },
  { label: "中式古典", value: "chinese-classic" },
  { label: "东方禅意", value: "oriental-zen" },
  { label: "美式乡村", value: "american-country" },
  { label: "美式传统", value: "american-traditional" },
  { label: "美式新古典", value: "american-neoclassic" },
  { label: "轻法式", value: "french-lite" },
  { label: "法式复古", value: "french-vintage" },
  { label: "法式宫廷", value: "french-chateau" },
  { label: "英式田园", value: "english-cottage" },
  { label: "英式古典", value: "english-classic" },
  { label: "地中海", value: "mediterranean" },
  { label: "西班牙风", value: "spanish" },
  { label: "意式轻奢", value: "italian-luxe" },
  { label: "意式现代", value: "italian-modern" },
  { label: "工业风", value: "industrial" },
  { label: "洛可可", value: "rococo" },
  { label: "巴洛克", value: "baroque" },
  { label: "新古典", value: "neoclassical" },
  { label: "后现代", value: "postmodern" },
  { label: "复古混搭", value: "retro-eclectic" },
  { label: "波西米亚", value: "bohemian" },
  { label: "乡村田园", value: "country-cottage" },
  { label: "海岸海洋", value: "coastal" },
  { label: "热带度假", value: "tropical" },
  { label: "侘寂混凝土", value: "wabi-concrete" },
  { label: "原生态", value: "raw-organic" },
  { label: "低奢木质", value: "warm-wood-luxe" },
  { label: "黑白灰", value: "black-white-grey" },
  { label: "高级灰", value: "greige" },
  { label: "都市轻工业", value: "urban-industrial" },
  { label: "智能家居现代", value: "smart-modern" },
  { label: "艺术画廊", value: "gallery-like" },
  { label: "极繁主义", value: "maximalist" },
  { label: "装饰艺术 Art Deco", value: "art-deco" },
  { label: "未来主义", value: "futuristic" },
  { label: "赛博风", value: "cyber" },
  { label: "亲子乐活", value: "family-kids" },
  { label: "长辈友好适老", value: "senior-friendly" },
];

const provinceOptions = [
  "北京市",
  "上海市",
  "天津市",
  "重庆市",
  "广东省",
  "浙江省",
  "江苏省",
  "山东省",
  "四川省",
  "湖北省",
  "湖南省",
  "福建省",
  "安徽省",
  "江西省",
  "河南省",
  "河北省",
  "山西省",
  "陕西省",
  "辽宁省",
  "吉林省",
  "黑龙江省",
  "海南省",
  "贵州省",
  "云南省",
  "甘肃省",
  "青海省",
  "内蒙古自治区",
  "广西壮族自治区",
  "西藏自治区",
  "宁夏回族自治区",
  "新疆维吾尔自治区",
  "香港特别行政区",
  "澳门特别行政区",
  "台湾省",
];

const cityOptions = [
  "北京",
  "上海",
  "广州",
  "深圳",
  "杭州",
  "南京",
  "苏州",
  "成都",
  "重庆",
  "武汉",
  "长沙",
  "厦门",
  "福州",
  "青岛",
  "济南",
  "郑州",
  "西安",
  "太原",
  "石家庄",
  "合肥",
  "南昌",
  "南宁",
  "昆明",
  "贵阳",
  "海口",
  "三亚",
  "乌鲁木齐",
  "拉萨",
  "银川",
  "呼和浩特",
  "香港",
  "澳门",
  "台北",
];

const propertyTypeOptions = [
  { label: "别墅", value: "villa" },
  { label: "大平层", value: "large-flat" },
  { label: "公寓", value: "apartment" },
  { label: "复式", value: "duplex" },
  { label: "跃层", value: "loft" },
  { label: "商业空间", value: "commercial" },
  { label: "样板间", value: "showcase" },
];

const UploadIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className="h-12 w-12 text-emerald-500"
  >
    <rect x="4" y="4" width="40" height="40" rx="12" fill="#ECFDF5" />
    <path
      d="M24 15L16 23H21V33H27V23H32L24 15Z"
      fill="currentColor"
      className="opacity-90"
    />
    <path
      d="M15 33H33"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="opacity-70"
    />
  </svg>
);

export default function Home() {
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [propertyType, setPropertyType] = useState<string>("");

  const selectedStyleLabels = useMemo(
    () =>
      selectedStyles
        .map(
          (value) =>
            styleOptions.find((option) => option.value === value)?.label ?? value,
        )
        .filter(Boolean),
    [selectedStyles],
  );

  const toggleStyle = (value: string) => {
    setSelectedStyles((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  return (
    <div className="min-h-screen bg-neutral-100 px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-10 shadow-xl shadow-neutral-200/60">
        <header className="mb-14 border-b border-neutral-200 pb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            室内设计案例采集
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-neutral-900">
            提交你的最新项目
          </h1>
          <p className="mt-4 max-w-2xl text-base text-neutral-500">
            请按照以下字段完整填写项目信息与素材。该页面为静态展示稿，暂不支持实际提交。
          </p>
        </header>

        <form className="space-y-12">
          <section className="space-y-6">
            <div>
              <label
                htmlFor="projectName"
                className="block text-sm font-medium text-neutral-700"
              >
                项目名称
              </label>
              <div className="mt-2 flex max-w-2xl flex-col gap-2">
                <input
                  id="projectName"
                  type="text"
                  placeholder="例如：广州万科天誉示范区样板间"
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-base focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                />
                <p className="text-sm text-neutral-400">
                  用于后台检索与对外展示，请保持简洁准确。
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="province"
                  className="block text-sm font-medium text-neutral-700"
                >
                  项目所在省份
                </label>
                <select
                  id="province"
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-700 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                  defaultValue=""
                >
                  <option value="" disabled>
                    请选择省份
                  </option>
                  {provinceOptions.map((province) => (
                    <option key={province} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-medium text-neutral-700"
                >
                  项目所在城市
                </label>
                <select
                  id="city"
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-700 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                  defaultValue=""
                >
                  <option value="" disabled>
                    请选择城市
                  </option>
                  {cityOptions.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-neutral-700">
                项目类型
              </span>
              <p className="mt-1 text-sm text-neutral-400">
                选择与项目定位最贴近的空间类型，管理员可据此筛选案例。
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {propertyTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={propertyType === option.value}
                    onClick={() =>
                      setPropertyType(
                        propertyType === option.value ? "" : option.value,
                      )
                    }
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium shadow-sm transition ${
                      propertyType === option.value
                        ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full border transition ${
                        propertyType === option.value
                          ? "border-emerald-400 bg-emerald-500"
                          : "border-neutral-200 bg-white"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div>
              <span className="block text-sm font-medium text-neutral-700">
                项目风格（可多选）
              </span>
              <p className="mt-1 text-sm text-neutral-400">
                至少选择 1 项，以便匹配平台作品库的标签体系。
              </p>
              <div className="mt-4 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/60 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
                  已选择风格
                </p>
                {selectedStyleLabels.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedStyleLabels.map((label) => (
                      <span
                        key={label}
                        className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-neutral-400">
                    暂未选择风格，请从下方标签中选择。
                  </p>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {styleOptions.map((style) => (
                  <button
                    key={style.value}
                    type="button"
                    aria-pressed={selectedStyles.includes(style.value)}
                    onClick={() => toggleStyle(style.value)}
                    className={`inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium shadow-sm transition ${
                      selectedStyles.includes(style.value)
                        ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                  >
                    <span
                      className={`transition ${
                        selectedStyles.includes(style.value)
                          ? "text-emerald-700"
                          : "text-neutral-700"
                      }`}
                    >
                      {style.label}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full border transition ${
                        selectedStyles.includes(style.value)
                          ? "border-emerald-400 bg-emerald-500"
                          : "border-neutral-200 bg-white"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div>
              <label
                htmlFor="projectHighlights"
                className="block text-sm font-medium text-neutral-700"
              >
                项目亮点
              </label>
              <div className="mt-2 flex flex-col gap-2">
                <textarea
                  id="projectHighlights"
                  rows={4}
                  placeholder="概述空间布局、材料选择、定制化设计等亮点..."
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-base focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                />
                <p className="text-sm text-neutral-400">
                  建议分点描述，突出 2–3 个最具代表性的亮点。
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="mainPalette"
                className="block text-sm font-medium text-neutral-700"
              >
                项目主色调
              </label>
              <div className="mt-2 flex max-w-xl flex-col gap-2">
                <input
                  id="mainPalette"
                  type="text"
                  placeholder="如：暖灰 + 米杏 + 深胡桃木"
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-base focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                />
                <p className="text-sm text-neutral-400">
                  可填写 2–3 种主色，便于平台生成色彩标签。
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-neutral-700"
              >
                项目介绍
              </label>
              <div className="mt-2 flex flex-col gap-2">
                <textarea
                  id="description"
                  rows={6}
                  placeholder="请描述项目背景、空间结构、设计理念与亮点..."
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-base focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
                />
                <p className="text-sm text-neutral-400">
                  建议 200–400 字，突出项目特征与设计成果。
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-neutral-800">
                图片素材上传
              </h2>
              <p className="mt-2 text-sm text-neutral-400">
                建议使用 JPG/PNG/WebP，单张不超过 5MB。后续将自动生成多尺寸版本。
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-medium text-neutral-700">
                    主要风格图片
                  </h3>
                  <p className="text-sm text-neutral-400">
                    上传 2–3 张最能体现项目风格的作品照（必填）。
                  </p>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 px-6 py-10 text-center transition hover:border-neutral-300 hover:bg-neutral-100">
                  <UploadIcon />
                  <div className="space-y-2 text-neutral-500">
                    <p className="font-medium text-neutral-600">
                      拖拽图片到此处或点击选择
                    </p>
                    <p className="text-sm text-neutral-400">
                      支持批量上传，推荐尺寸 3000×2000px
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
                  >
                    选择文件
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-medium text-neutral-700">
                    其他风格图片
                  </h3>
                  <p className="text-sm text-neutral-400">
                    支持上传 0–20 张补充空间或细节的图片（选填）。
                  </p>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50 px-6 py-10 text-center transition hover:border-neutral-300 hover:bg-neutral-100">
                  <UploadIcon />
                  <div className="space-y-2 text-neutral-500">
                    <p className="font-medium text-neutral-600">
                      拖拽图片到此处或点击选择
                    </p>
                    <p className="text-sm text-neutral-400">
                      支持批量上传，单张不超过 10MB
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-lg bg-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-300"
                  >
                    选择文件
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-sm text-neutral-500">
            当前页面仅用于静态设计展示，后续会接入表单校验、文件上传与后端存储流程。
          </section>

          <div>
            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-emerald-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:ring-offset-2 focus:ring-offset-white"
            >
              提交案例
              <span className="h-2.5 w-2.5 rounded-full bg-white/70 shadow-inner shadow-white/40" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
