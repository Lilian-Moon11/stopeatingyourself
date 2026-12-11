import { componentRegistry } from "../../quartz/components/registry"

export type { BacklinksOptions } from "./backlinks"
export type { BasesEntry, BasesView, FilterNode, GroupBy, PropertyConfig, SortDirection, SummaryType, ViewRenderer, ViewRendererProps, ViewTypeRegistration, BasesData, BasesPageOptions } from "./bases-page"
export type { BreadcrumbOptions } from "./breadcrumbs"
export type { CanvasBackgroundStyle, CanvasColor, CanvasData, CanvasEdge, CanvasEnd, CanvasFileNode, CanvasGroupNode, CanvasLinkNode, CanvasNode, CanvasSide, CanvasTextNode, CanvasPageOptions } from "./canvas-page"
export type { CitationsOptions } from "./citations"
export type { CommentsOptions } from "./comments"
export type { ContentDetails, ContentIndexMap } from "./content-index"
export type { ContentMetaOptions } from "./content-meta"
export type { ContentPageOptions, ContentBodyOptions } from "./content-page"
export type { CrawlLinksOptions } from "./crawl-links"
export type { CreatedModifiedDateOptions } from "./created-modified-date"
export type { DescriptionOptions } from "./description"
export type { ShadowContentIndexEntry, ShadowIndexBlob, ShadowIndexFile, EncryptedPageComponentOptions, EncryptedContentIndexOptions, EncryptedPagesOptions } from "./encrypted-pages"
export type { ExplorerOptions } from "./explorer"
export type { FolderPageOptions } from "./folder-page"
export type { FontFileEntry, FontSpecification, GoogleFontFile, ProcessedFontResult, QuartzFontRegistry, FontsOptions } from "./fonts"
export type { FooterOptions } from "./footer"
export type { GfmOptions } from "./github-flavored-markdown"
export type { D3Config, GraphOptions } from "./graph"
export type { Args, LatexOptions } from "./latex"
export type { NotePropertiesComponentOptions, NotePropertiesOptions } from "./note-properties"
export type { ObsidianFlavoredMarkdownOptions } from "./obsidian-flavored-markdown"
export type { ImageOptions, SocialImageFileData, SocialImageOptions, UserOpts } from "./og-image"
export type { OxHugoOptions } from "./ox-hugo"
export type { RecentNotesOptions } from "./recent-notes"
export type { RoamOptions } from "./roam"
export type { SearchField, SearchOptions } from "./search"
export type { StackedPagesOptions, ExampleComponentOptions, StackedPagesComponentOptions, ExampleEmitterOptions, ExampleFilterOptions, ExampleTransformerOptions } from "./stacked-pages"
export type { SyntaxHighlightingOptions } from "./syntax-highlighting"
export type { TableOfContentsTransformerOptions, TocEntry } from "./table-of-contents"
export type { TagPageOptions } from "./tag-page"
export { registerCustomViews, viewRegistry, compile, evaluate, evaluateFilter, resolvePropertyValue } from "./bases-page"
export { CanvasFrame } from "./canvas-page"
export { ContentMeta } from "./content-meta"
export { SHADOW_INDEX_VERSION, decrypt, encryptAesGcm } from "./encrypted-pages"
export { CustomOgImagesEmitterName } from "./og-image"
export { filterListedPages, isFolderPageSlug, isTagPageSlug, resolveDefaultDateType, withResolvedDateType } from "./recent-notes"
export { ExampleComponent } from "./stacked-pages"
export { tokenClassifierTransformer } from "./syntax-highlighting"
import { AliasRedirects as __quartzPlugin0_AliasRedirects } from "./alias-redirects"
import { ArticleTitle as __quartzPlugin1_ArticleTitle } from "./article-title"
import { Backlinks as __quartzPlugin2_Backlinks } from "./backlinks"
import { BasesBody as __quartzPlugin3_BasesBody, BasesPage as __quartzPlugin3_BasesPage, BasesTransformer as __quartzPlugin3_BasesTransformer } from "./bases-page"
import { Breadcrumbs as __quartzPlugin4_Breadcrumbs } from "./breadcrumbs"
import { CanvasBody as __quartzPlugin5_CanvasBody, CanvasPage as __quartzPlugin5_CanvasPage } from "./canvas-page"
import { Citations as __quartzPlugin6_Citations } from "./citations"
import { CNAME as __quartzPlugin7_CNAME } from "./cname"
import { Comments as __quartzPlugin8_Comments } from "./comments"
import { ContentIndex as __quartzPlugin9_ContentIndex } from "./content-index"
import { ContentBody as __quartzPlugin10_ContentBody, ContentPage as __quartzPlugin10_ContentPage } from "./content-page"
import { CrawlLinks as __quartzPlugin11_CrawlLinks } from "./crawl-links"
import { CreatedModifiedDate as __quartzPlugin12_CreatedModifiedDate } from "./created-modified-date"
import { Darkmode as __quartzPlugin13_Darkmode } from "./darkmode"
import { Description as __quartzPlugin14_Description } from "./description"
import { EncryptedPage as __quartzPlugin15_EncryptedPage, EncryptedContentIndex as __quartzPlugin15_EncryptedContentIndex, EncryptedPages as __quartzPlugin15_EncryptedPages } from "./encrypted-pages"
import { ExplicitPublish as __quartzPlugin16_ExplicitPublish } from "./explicit-publish"
import { Explorer as __quartzPlugin17_Explorer } from "./explorer"
import { Favicon as __quartzPlugin18_Favicon } from "./favicon"
import { FolderPage as __quartzPlugin19_FolderPage, FolderContent as __quartzPlugin19_FolderContent } from "./folder-page"
import { FontsEmitter as __quartzPlugin20_FontsEmitter, Fonts as __quartzPlugin20_Fonts } from "./fonts"
import { Footer as __quartzPlugin21_Footer } from "./footer"
import { GitHubFlavoredMarkdown as __quartzPlugin22_GitHubFlavoredMarkdown } from "./github-flavored-markdown"
import { Graph as __quartzPlugin23_Graph } from "./graph"
import { HardLineBreaks as __quartzPlugin24_HardLineBreaks } from "./hard-line-breaks"
import { Latex as __quartzPlugin25_Latex } from "./latex"
import { NotePropertiesComponent as __quartzPlugin26_NotePropertiesComponent, NoteProperties as __quartzPlugin26_NoteProperties } from "./note-properties"
import { ObsidianFlavoredMarkdown as __quartzPlugin27_ObsidianFlavoredMarkdown } from "./obsidian-flavored-markdown"
import { CustomOgImages as __quartzPlugin28_CustomOgImages } from "./og-image"
import { OxHugoFlavouredMarkdown as __quartzPlugin29_OxHugoFlavouredMarkdown } from "./ox-hugo"
import { PageTitle as __quartzPlugin30_PageTitle } from "./page-title"
import { ReaderMode as __quartzPlugin31_ReaderMode } from "./reader-mode"
import { RecentNotes as __quartzPlugin32_RecentNotes } from "./recent-notes"
import { RemoveDrafts as __quartzPlugin33_RemoveDrafts } from "./remove-draft"
import { RoamFlavoredMarkdown as __quartzPlugin34_RoamFlavoredMarkdown } from "./roam"
import { Search as __quartzPlugin35_Search } from "./search"
import { Spacer as __quartzPlugin36_Spacer } from "./spacer"
import { StackedPages as __quartzPlugin37_StackedPages, ExampleEmitter as __quartzPlugin37_ExampleEmitter, ExampleFilter as __quartzPlugin37_ExampleFilter, ExampleTransformer as __quartzPlugin37_ExampleTransformer } from "./stacked-pages"
import { SyntaxHighlighting as __quartzPlugin38_SyntaxHighlighting } from "./syntax-highlighting"
import { TableOfContents as __quartzPlugin39_TableOfContents, TableOfContentsTransformer as __quartzPlugin39_TableOfContentsTransformer } from "./table-of-contents"
import { TagList as __quartzPlugin40_TagList } from "./tag-list"
import { TagPage as __quartzPlugin41_TagPage, TagContent as __quartzPlugin41_TagContent } from "./tag-page"
import { UnlistedPages as __quartzPlugin42_UnlistedPages } from "./unlisted-pages"

type AnyFn = (...args: unknown[]) => unknown
export const plugins: Record<string, Record<string, AnyFn>> = {
  "alias-redirects": {
    AliasRedirects: (...args: unknown[]) => { componentRegistry.setOptionOverrides("alias-redirects", args[0] as Record<string, unknown>); return (__quartzPlugin0_AliasRedirects as unknown as AnyFn)(...args) },
  },
  "article-title": {
    ArticleTitle: (...args: unknown[]) => { componentRegistry.setOptionOverrides("article-title", args[0] as Record<string, unknown>); return (__quartzPlugin1_ArticleTitle as unknown as AnyFn)(...args) },
  },
  "backlinks": {
    Backlinks: (...args: unknown[]) => { componentRegistry.setOptionOverrides("backlinks", args[0] as Record<string, unknown>); return (__quartzPlugin2_Backlinks as unknown as AnyFn)(...args) },
  },
  "bases-page": {
    BasesBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("bases-page", args[0] as Record<string, unknown>); return (__quartzPlugin3_BasesBody as unknown as AnyFn)(...args) },
    BasesPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("bases-page", args[0] as Record<string, unknown>); return (__quartzPlugin3_BasesPage as unknown as AnyFn)(...args) },
    BasesTransformer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("bases-page", args[0] as Record<string, unknown>); return (__quartzPlugin3_BasesTransformer as unknown as AnyFn)(...args) },
  },
  "breadcrumbs": {
    Breadcrumbs: (...args: unknown[]) => { componentRegistry.setOptionOverrides("breadcrumbs", args[0] as Record<string, unknown>); return (__quartzPlugin4_Breadcrumbs as unknown as AnyFn)(...args) },
  },
  "canvas-page": {
    CanvasBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("canvas-page", args[0] as Record<string, unknown>); return (__quartzPlugin5_CanvasBody as unknown as AnyFn)(...args) },
    CanvasPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("canvas-page", args[0] as Record<string, unknown>); return (__quartzPlugin5_CanvasPage as unknown as AnyFn)(...args) },
  },
  "citations": {
    Citations: (...args: unknown[]) => { componentRegistry.setOptionOverrides("citations", args[0] as Record<string, unknown>); return (__quartzPlugin6_Citations as unknown as AnyFn)(...args) },
  },
  "cname": {
    CNAME: (...args: unknown[]) => { componentRegistry.setOptionOverrides("cname", args[0] as Record<string, unknown>); return (__quartzPlugin7_CNAME as unknown as AnyFn)(...args) },
  },
  "comments": {
    Comments: (...args: unknown[]) => { componentRegistry.setOptionOverrides("comments", args[0] as Record<string, unknown>); return (__quartzPlugin8_Comments as unknown as AnyFn)(...args) },
  },
  "content-index": {
    ContentIndex: (...args: unknown[]) => { componentRegistry.setOptionOverrides("content-index", args[0] as Record<string, unknown>); return (__quartzPlugin9_ContentIndex as unknown as AnyFn)(...args) },
  },
  "content-page": {
    ContentBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("content-page", args[0] as Record<string, unknown>); return (__quartzPlugin10_ContentBody as unknown as AnyFn)(...args) },
    ContentPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("content-page", args[0] as Record<string, unknown>); return (__quartzPlugin10_ContentPage as unknown as AnyFn)(...args) },
  },
  "crawl-links": {
    CrawlLinks: (...args: unknown[]) => { componentRegistry.setOptionOverrides("crawl-links", args[0] as Record<string, unknown>); return (__quartzPlugin11_CrawlLinks as unknown as AnyFn)(...args) },
  },
  "created-modified-date": {
    CreatedModifiedDate: (...args: unknown[]) => { componentRegistry.setOptionOverrides("created-modified-date", args[0] as Record<string, unknown>); return (__quartzPlugin12_CreatedModifiedDate as unknown as AnyFn)(...args) },
  },
  "darkmode": {
    Darkmode: (...args: unknown[]) => { componentRegistry.setOptionOverrides("darkmode", args[0] as Record<string, unknown>); return (__quartzPlugin13_Darkmode as unknown as AnyFn)(...args) },
  },
  "description": {
    Description: (...args: unknown[]) => { componentRegistry.setOptionOverrides("description", args[0] as Record<string, unknown>); return (__quartzPlugin14_Description as unknown as AnyFn)(...args) },
  },
  "encrypted-pages": {
    EncryptedPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("encrypted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin15_EncryptedPage as unknown as AnyFn)(...args) },
    EncryptedContentIndex: (...args: unknown[]) => { componentRegistry.setOptionOverrides("encrypted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin15_EncryptedContentIndex as unknown as AnyFn)(...args) },
    EncryptedPages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("encrypted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin15_EncryptedPages as unknown as AnyFn)(...args) },
  },
  "explicit-publish": {
    ExplicitPublish: (...args: unknown[]) => { componentRegistry.setOptionOverrides("explicit-publish", args[0] as Record<string, unknown>); return (__quartzPlugin16_ExplicitPublish as unknown as AnyFn)(...args) },
  },
  "explorer": {
    Explorer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("explorer", args[0] as Record<string, unknown>); return (__quartzPlugin17_Explorer as unknown as AnyFn)(...args) },
  },
  "favicon": {
    Favicon: (...args: unknown[]) => { componentRegistry.setOptionOverrides("favicon", args[0] as Record<string, unknown>); return (__quartzPlugin18_Favicon as unknown as AnyFn)(...args) },
  },
  "folder-page": {
    FolderPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("folder-page", args[0] as Record<string, unknown>); return (__quartzPlugin19_FolderPage as unknown as AnyFn)(...args) },
    FolderContent: (...args: unknown[]) => { componentRegistry.setOptionOverrides("folder-page", args[0] as Record<string, unknown>); return (__quartzPlugin19_FolderContent as unknown as AnyFn)(...args) },
  },
  "fonts": {
    FontsEmitter: (...args: unknown[]) => { componentRegistry.setOptionOverrides("fonts", args[0] as Record<string, unknown>); return (__quartzPlugin20_FontsEmitter as unknown as AnyFn)(...args) },
    Fonts: (...args: unknown[]) => { componentRegistry.setOptionOverrides("fonts", args[0] as Record<string, unknown>); return (__quartzPlugin20_Fonts as unknown as AnyFn)(...args) },
  },
  "footer": {
    Footer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("footer", args[0] as Record<string, unknown>); return (__quartzPlugin21_Footer as unknown as AnyFn)(...args) },
  },
  "github-flavored-markdown": {
    GitHubFlavoredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("github-flavored-markdown", args[0] as Record<string, unknown>); return (__quartzPlugin22_GitHubFlavoredMarkdown as unknown as AnyFn)(...args) },
  },
  "graph": {
    Graph: (...args: unknown[]) => { componentRegistry.setOptionOverrides("graph", args[0] as Record<string, unknown>); return (__quartzPlugin23_Graph as unknown as AnyFn)(...args) },
  },
  "hard-line-breaks": {
    HardLineBreaks: (...args: unknown[]) => { componentRegistry.setOptionOverrides("hard-line-breaks", args[0] as Record<string, unknown>); return (__quartzPlugin24_HardLineBreaks as unknown as AnyFn)(...args) },
  },
  "latex": {
    Latex: (...args: unknown[]) => { componentRegistry.setOptionOverrides("latex", args[0] as Record<string, unknown>); return (__quartzPlugin25_Latex as unknown as AnyFn)(...args) },
  },
  "note-properties": {
    NotePropertiesComponent: (...args: unknown[]) => { componentRegistry.setOptionOverrides("note-properties", args[0] as Record<string, unknown>); return (__quartzPlugin26_NotePropertiesComponent as unknown as AnyFn)(...args) },
    NoteProperties: (...args: unknown[]) => { componentRegistry.setOptionOverrides("note-properties", args[0] as Record<string, unknown>); return (__quartzPlugin26_NoteProperties as unknown as AnyFn)(...args) },
  },
  "obsidian-flavored-markdown": {
    ObsidianFlavoredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("obsidian-flavored-markdown", args[0] as Record<string, unknown>); return (__quartzPlugin27_ObsidianFlavoredMarkdown as unknown as AnyFn)(...args) },
  },
  "og-image": {
    CustomOgImages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("og-image", args[0] as Record<string, unknown>); return (__quartzPlugin28_CustomOgImages as unknown as AnyFn)(...args) },
  },
  "ox-hugo": {
    OxHugoFlavouredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("ox-hugo", args[0] as Record<string, unknown>); return (__quartzPlugin29_OxHugoFlavouredMarkdown as unknown as AnyFn)(...args) },
  },
  "page-title": {
    PageTitle: (...args: unknown[]) => { componentRegistry.setOptionOverrides("page-title", args[0] as Record<string, unknown>); return (__quartzPlugin30_PageTitle as unknown as AnyFn)(...args) },
  },
  "reader-mode": {
    ReaderMode: (...args: unknown[]) => { componentRegistry.setOptionOverrides("reader-mode", args[0] as Record<string, unknown>); return (__quartzPlugin31_ReaderMode as unknown as AnyFn)(...args) },
  },
  "recent-notes": {
    RecentNotes: (...args: unknown[]) => { componentRegistry.setOptionOverrides("recent-notes", args[0] as Record<string, unknown>); return (__quartzPlugin32_RecentNotes as unknown as AnyFn)(...args) },
  },
  "remove-draft": {
    RemoveDrafts: (...args: unknown[]) => { componentRegistry.setOptionOverrides("remove-draft", args[0] as Record<string, unknown>); return (__quartzPlugin33_RemoveDrafts as unknown as AnyFn)(...args) },
  },
  "roam": {
    RoamFlavoredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("roam", args[0] as Record<string, unknown>); return (__quartzPlugin34_RoamFlavoredMarkdown as unknown as AnyFn)(...args) },
  },
  "search": {
    Search: (...args: unknown[]) => { componentRegistry.setOptionOverrides("search", args[0] as Record<string, unknown>); return (__quartzPlugin35_Search as unknown as AnyFn)(...args) },
  },
  "spacer": {
    Spacer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("spacer", args[0] as Record<string, unknown>); return (__quartzPlugin36_Spacer as unknown as AnyFn)(...args) },
  },
  "stacked-pages": {
    StackedPages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("stacked-pages", args[0] as Record<string, unknown>); return (__quartzPlugin37_StackedPages as unknown as AnyFn)(...args) },
    ExampleEmitter: (...args: unknown[]) => { componentRegistry.setOptionOverrides("stacked-pages", args[0] as Record<string, unknown>); return (__quartzPlugin37_ExampleEmitter as unknown as AnyFn)(...args) },
    ExampleFilter: (...args: unknown[]) => { componentRegistry.setOptionOverrides("stacked-pages", args[0] as Record<string, unknown>); return (__quartzPlugin37_ExampleFilter as unknown as AnyFn)(...args) },
    ExampleTransformer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("stacked-pages", args[0] as Record<string, unknown>); return (__quartzPlugin37_ExampleTransformer as unknown as AnyFn)(...args) },
  },
  "syntax-highlighting": {
    SyntaxHighlighting: (...args: unknown[]) => { componentRegistry.setOptionOverrides("syntax-highlighting", args[0] as Record<string, unknown>); return (__quartzPlugin38_SyntaxHighlighting as unknown as AnyFn)(...args) },
  },
  "table-of-contents": {
    TableOfContents: (...args: unknown[]) => { componentRegistry.setOptionOverrides("table-of-contents", args[0] as Record<string, unknown>); return (__quartzPlugin39_TableOfContents as unknown as AnyFn)(...args) },
    TableOfContentsTransformer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("table-of-contents", args[0] as Record<string, unknown>); return (__quartzPlugin39_TableOfContentsTransformer as unknown as AnyFn)(...args) },
  },
  "tag-list": {
    TagList: (...args: unknown[]) => { componentRegistry.setOptionOverrides("tag-list", args[0] as Record<string, unknown>); return (__quartzPlugin40_TagList as unknown as AnyFn)(...args) },
  },
  "tag-page": {
    TagPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("tag-page", args[0] as Record<string, unknown>); return (__quartzPlugin41_TagPage as unknown as AnyFn)(...args) },
    TagContent: (...args: unknown[]) => { componentRegistry.setOptionOverrides("tag-page", args[0] as Record<string, unknown>); return (__quartzPlugin41_TagContent as unknown as AnyFn)(...args) },
  },
  "unlisted-pages": {
    UnlistedPages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("unlisted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin42_UnlistedPages as unknown as AnyFn)(...args) },
  },
}

export const AliasRedirects = plugins["alias-redirects"].AliasRedirects as unknown as typeof __quartzPlugin0_AliasRedirects
export const ArticleTitle = plugins["article-title"].ArticleTitle as unknown as typeof __quartzPlugin1_ArticleTitle
export const Backlinks = plugins["backlinks"].Backlinks as unknown as typeof __quartzPlugin2_Backlinks
export const BasesBody = plugins["bases-page"].BasesBody as unknown as typeof __quartzPlugin3_BasesBody
export const BasesPage = plugins["bases-page"].BasesPage as unknown as typeof __quartzPlugin3_BasesPage
export const BasesTransformer = plugins["bases-page"].BasesTransformer as unknown as typeof __quartzPlugin3_BasesTransformer
export const Breadcrumbs = plugins["breadcrumbs"].Breadcrumbs as unknown as typeof __quartzPlugin4_Breadcrumbs
export const CanvasBody = plugins["canvas-page"].CanvasBody as unknown as typeof __quartzPlugin5_CanvasBody
export const CanvasPage = plugins["canvas-page"].CanvasPage as unknown as typeof __quartzPlugin5_CanvasPage
export const Citations = plugins["citations"].Citations as unknown as typeof __quartzPlugin6_Citations
export const CNAME = plugins["cname"].CNAME as unknown as typeof __quartzPlugin7_CNAME
export const Comments = plugins["comments"].Comments as unknown as typeof __quartzPlugin8_Comments
export const ContentIndex = plugins["content-index"].ContentIndex as unknown as typeof __quartzPlugin9_ContentIndex
export const ContentBody = plugins["content-page"].ContentBody as unknown as typeof __quartzPlugin10_ContentBody
export const ContentPage = plugins["content-page"].ContentPage as unknown as typeof __quartzPlugin10_ContentPage
export const CrawlLinks = plugins["crawl-links"].CrawlLinks as unknown as typeof __quartzPlugin11_CrawlLinks
export const CreatedModifiedDate = plugins["created-modified-date"].CreatedModifiedDate as unknown as typeof __quartzPlugin12_CreatedModifiedDate
export const Darkmode = plugins["darkmode"].Darkmode as unknown as typeof __quartzPlugin13_Darkmode
export const Description = plugins["description"].Description as unknown as typeof __quartzPlugin14_Description
export const EncryptedPage = plugins["encrypted-pages"].EncryptedPage as unknown as typeof __quartzPlugin15_EncryptedPage
export const EncryptedContentIndex = plugins["encrypted-pages"].EncryptedContentIndex as unknown as typeof __quartzPlugin15_EncryptedContentIndex
export const EncryptedPages = plugins["encrypted-pages"].EncryptedPages as unknown as typeof __quartzPlugin15_EncryptedPages
export const ExplicitPublish = plugins["explicit-publish"].ExplicitPublish as unknown as typeof __quartzPlugin16_ExplicitPublish
export const Explorer = plugins["explorer"].Explorer as unknown as typeof __quartzPlugin17_Explorer
export const Favicon = plugins["favicon"].Favicon as unknown as typeof __quartzPlugin18_Favicon
export const FolderPage = plugins["folder-page"].FolderPage as unknown as typeof __quartzPlugin19_FolderPage
export const FolderContent = plugins["folder-page"].FolderContent as unknown as typeof __quartzPlugin19_FolderContent
export const FontsEmitter = plugins["fonts"].FontsEmitter as unknown as typeof __quartzPlugin20_FontsEmitter
export const Fonts = plugins["fonts"].Fonts as unknown as typeof __quartzPlugin20_Fonts
export const Footer = plugins["footer"].Footer as unknown as typeof __quartzPlugin21_Footer
export const GitHubFlavoredMarkdown = plugins["github-flavored-markdown"].GitHubFlavoredMarkdown as unknown as typeof __quartzPlugin22_GitHubFlavoredMarkdown
export const Graph = plugins["graph"].Graph as unknown as typeof __quartzPlugin23_Graph
export const HardLineBreaks = plugins["hard-line-breaks"].HardLineBreaks as unknown as typeof __quartzPlugin24_HardLineBreaks
export const Latex = plugins["latex"].Latex as unknown as typeof __quartzPlugin25_Latex
export const NotePropertiesComponent = plugins["note-properties"].NotePropertiesComponent as unknown as typeof __quartzPlugin26_NotePropertiesComponent
export const NoteProperties = plugins["note-properties"].NoteProperties as unknown as typeof __quartzPlugin26_NoteProperties
export const ObsidianFlavoredMarkdown = plugins["obsidian-flavored-markdown"].ObsidianFlavoredMarkdown as unknown as typeof __quartzPlugin27_ObsidianFlavoredMarkdown
export const CustomOgImages = plugins["og-image"].CustomOgImages as unknown as typeof __quartzPlugin28_CustomOgImages
export const OxHugoFlavouredMarkdown = plugins["ox-hugo"].OxHugoFlavouredMarkdown as unknown as typeof __quartzPlugin29_OxHugoFlavouredMarkdown
export const PageTitle = plugins["page-title"].PageTitle as unknown as typeof __quartzPlugin30_PageTitle
export const ReaderMode = plugins["reader-mode"].ReaderMode as unknown as typeof __quartzPlugin31_ReaderMode
export const RecentNotes = plugins["recent-notes"].RecentNotes as unknown as typeof __quartzPlugin32_RecentNotes
export const RemoveDrafts = plugins["remove-draft"].RemoveDrafts as unknown as typeof __quartzPlugin33_RemoveDrafts
export const RoamFlavoredMarkdown = plugins["roam"].RoamFlavoredMarkdown as unknown as typeof __quartzPlugin34_RoamFlavoredMarkdown
export const Search = plugins["search"].Search as unknown as typeof __quartzPlugin35_Search
export const Spacer = plugins["spacer"].Spacer as unknown as typeof __quartzPlugin36_Spacer
export const StackedPages = plugins["stacked-pages"].StackedPages as unknown as typeof __quartzPlugin37_StackedPages
export const ExampleEmitter = plugins["stacked-pages"].ExampleEmitter as unknown as typeof __quartzPlugin37_ExampleEmitter
export const ExampleFilter = plugins["stacked-pages"].ExampleFilter as unknown as typeof __quartzPlugin37_ExampleFilter
export const ExampleTransformer = plugins["stacked-pages"].ExampleTransformer as unknown as typeof __quartzPlugin37_ExampleTransformer
export const SyntaxHighlighting = plugins["syntax-highlighting"].SyntaxHighlighting as unknown as typeof __quartzPlugin38_SyntaxHighlighting
export const TableOfContents = plugins["table-of-contents"].TableOfContents as unknown as typeof __quartzPlugin39_TableOfContents
export const TableOfContentsTransformer = plugins["table-of-contents"].TableOfContentsTransformer as unknown as typeof __quartzPlugin39_TableOfContentsTransformer
export const TagList = plugins["tag-list"].TagList as unknown as typeof __quartzPlugin40_TagList
export const TagPage = plugins["tag-page"].TagPage as unknown as typeof __quartzPlugin41_TagPage
export const TagContent = plugins["tag-page"].TagContent as unknown as typeof __quartzPlugin41_TagContent
export const UnlistedPages = plugins["unlisted-pages"].UnlistedPages as unknown as typeof __quartzPlugin42_UnlistedPages
