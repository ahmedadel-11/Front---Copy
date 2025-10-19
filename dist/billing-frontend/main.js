"use strict";
(self["webpackChunkbilling_frontend"] = self["webpackChunkbilling_frontend"] || []).push([["main"],{

/***/ 92:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/toolbar */ 9552);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/sidenav */ 7049);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_list__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/list */ 943);
/* harmony import */ var _angular_material_menu__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/menu */ 1034);
/* harmony import */ var _angular_material_badge__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/badge */ 6256);
/* harmony import */ var _angular_material_divider__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/divider */ 4102);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 271);
/* harmony import */ var _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/cdk/layout */ 7912);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./services/auth.service */ 4796);

























const _c0 = ["drawer"];
function AppComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 4)(1, "mat-toolbar", 5)(2, "button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const drawer_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](38);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](drawer_r2.toggle());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "menu");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 7)(6, "mat-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Billing System");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](10, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "button", 11)(12, "mat-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, "notifications");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "button", 13)(15, "div", 14)(16, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17, "account_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "mat-menu", 15, 1)(20, "div", 16)(21, "div", 17)(22, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](23, "account_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "div", 18)(25, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](27, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](29, "Administrator");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](30, "mat-divider");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_button_click_31_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.logout());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](32, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](33, "logout");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](34, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](35, "Sign Out");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](36, "mat-sidenav-container", 22)(37, "mat-sidenav", 23, 2)(39, "div", 24)(40, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](41, "Navigation");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](42, "mat-nav-list", 25)(43, "a", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_a_click_43_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.closeSidenavOnMobile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](44, "div", 27)(45, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](46, "dashboard");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](47, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](48, "Dashboard");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](49, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](50, "a", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_a_click_50_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.closeSidenavOnMobile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](51, "div", 27)(52, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](53, "business");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](54, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](55, "Companies");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](56, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](57, "a", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_a_click_57_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.closeSidenavOnMobile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](58, "div", 27)(59, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](60, "people");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](61, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](62, "Workers");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](63, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](64, "a", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_a_click_64_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.closeSidenavOnMobile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](65, "div", 27)(66, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](67, "category");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](68, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](69, "Worker Classes");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](70, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](71, "a", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_a_click_71_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.closeSidenavOnMobile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](72, "div", 27)(73, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](74, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](75, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](76, "Billing Limits");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](77, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](78, "a", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AppComponent_div_0_Template_a_click_78_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.closeSidenavOnMobile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](79, "div", 27)(80, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](81, "analytics");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](82, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](83, "Limit Resolution");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](84, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](85, "mat-sidenav-content", 36)(86, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](87, "router-outlet");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const userMenu_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](19);
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("matMenuTriggerFor", userMenu_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"]((tmp_5_0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](27, 4, ctx_r2.user$)) == null ? null : tmp_5_0.username);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("opened", ctx_r2.isDesktop)("mode", ctx_r2.sidenavMode);
  }
}
function AppComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "router-outlet");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
class AppComponent {
  constructor(authService, router, breakpointObserver) {
    this.authService = authService;
    this.router = router;
    this.breakpointObserver = breakpointObserver;
    this.title = 'Billing System';
    this.isDesktop = false;
    this.sidenavMode = 'side';
    this.isLoggedIn$ = this.authService.token$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(token => !!token));
    this.user$ = this.authService.user$;
  }
  ngOnInit() {
    // Handle responsive design
    this.breakpointObserver.observe([_angular_cdk_layout__WEBPACK_IMPORTED_MODULE_3__.Breakpoints.Web, _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_3__.Breakpoints.Tablet]).subscribe(result => {
      this.isDesktop = result.matches;
      this.sidenavMode = this.isDesktop ? 'side' : 'over';
    });
  }
  ngOnDestroy() {
    // Cleanup if needed
  }
  closeSidenavOnMobile() {
    if (!this.isDesktop && this.drawer) {
      this.drawer.close();
    }
  }
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
  static {
    this.ɵfac = function AppComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_cdk_layout__WEBPACK_IMPORTED_MODULE_3__.BreakpointObserver));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      viewQuery: function AppComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.drawer = _t.first);
        }
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
      decls: 4,
      vars: 4,
      consts: [["loginView", ""], ["userMenu", "matMenu"], ["drawer", ""], ["class", "app-container", 4, "ngIf", "ngIfElse"], [1, "app-container"], [1, "modern-toolbar"], ["type", "button", "aria-label", "Toggle sidenav", "mat-icon-button", "", 1, "menu-button", 3, "click"], [1, "toolbar-brand"], [1, "brand-icon"], [1, "brand-text"], [1, "toolbar-spacer"], ["mat-icon-button", "", 1, "notification-button"], ["matBadge", "3", "matBadgeColor", "accent", "matBadgeSize", "small"], ["mat-icon-button", "", 1, "user-button", 3, "matMenuTriggerFor"], [1, "user-avatar"], [1, "user-menu"], [1, "user-info"], [1, "user-avatar-large"], [1, "user-details"], [1, "username"], [1, "user-role"], ["mat-menu-item", "", 1, "logout-button", 3, "click"], [1, "sidenav-container"], [1, "modern-sidenav", 3, "opened", "mode"], [1, "sidenav-header"], [1, "nav-list"], ["mat-list-item", "", "routerLink", "/dashboard", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "nav-item-content"], [1, "nav-icon"], [1, "nav-text"], [1, "nav-indicator"], ["mat-list-item", "", "routerLink", "/companies", "routerLinkActive", "active", 1, "nav-item", 3, "click"], ["mat-list-item", "", "routerLink", "/workers", "routerLinkActive", "active", 1, "nav-item", 3, "click"], ["mat-list-item", "", "routerLink", "/worker-classes", "routerLinkActive", "active", 1, "nav-item", 3, "click"], ["mat-list-item", "", "routerLink", "/limits", "routerLinkActive", "active", 1, "nav-item", 3, "click"], ["mat-list-item", "", "routerLink", "/limit-resolution", "routerLinkActive", "active", 1, "nav-item", 3, "click"], [1, "main-content"], [1, "content-wrapper"], [1, "login-wrapper"]],
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, AppComponent_div_0_Template, 88, 6, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](1, "async");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, AppComponent_ng_template_2_Template, 2, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplateRefExtractor"]);
        }
        if (rf & 2) {
          const loginView_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](1, 2, ctx.isLoggedIn$))("ngIfElse", loginView_r5);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.AsyncPipe, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterOutlet, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLink, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLinkActive, _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_6__.MatToolbarModule, _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_6__.MatToolbar, _angular_material_button__WEBPACK_IMPORTED_MODULE_7__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_7__.MatIconButton, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_8__.MatSidenavModule, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_8__.MatSidenav, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_8__.MatSidenavContainer, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_8__.MatSidenavContent, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIcon, _angular_material_list__WEBPACK_IMPORTED_MODULE_10__.MatListModule, _angular_material_list__WEBPACK_IMPORTED_MODULE_10__.MatNavList, _angular_material_list__WEBPACK_IMPORTED_MODULE_10__.MatListItem, _angular_material_divider__WEBPACK_IMPORTED_MODULE_11__.MatDivider, _angular_material_menu__WEBPACK_IMPORTED_MODULE_12__.MatMenuModule, _angular_material_menu__WEBPACK_IMPORTED_MODULE_12__.MatMenu, _angular_material_menu__WEBPACK_IMPORTED_MODULE_12__.MatMenuItem, _angular_material_menu__WEBPACK_IMPORTED_MODULE_12__.MatMenuTrigger, _angular_material_badge__WEBPACK_IMPORTED_MODULE_13__.MatBadgeModule, _angular_material_badge__WEBPACK_IMPORTED_MODULE_13__.MatBadge, _angular_material_divider__WEBPACK_IMPORTED_MODULE_11__.MatDividerModule],
      styles: [".app-container[_ngcontent-%COMP%] {\n  height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n\n\n\n.modern-toolbar[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);\n  color: white;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);\n  z-index: 1000;\n  height: 64px;\n  padding: 0 16px;\n}\n\n.toolbar-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-left: 16px;\n}\n\n.brand-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n\n.brand-text[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n}\n\n.menu-button[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  transition: var(--transition);\n}\n\n.menu-button[_ngcontent-%COMP%]:hover {\n  background-color: rgba(255, 255, 255, 0.1);\n  transform: scale(1.1);\n}\n\n.toolbar-spacer[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n}\n\n.notification-button[_ngcontent-%COMP%], .user-button[_ngcontent-%COMP%] {\n  transition: var(--transition);\n  margin-left: 8px;\n}\n\n.notification-button[_ngcontent-%COMP%]:hover, .user-button[_ngcontent-%COMP%]:hover {\n  background-color: rgba(255, 255, 255, 0.1);\n  transform: scale(1.05);\n}\n\n.user-avatar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n}\n\n\n\n.user-menu[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  border-radius: var(--border-radius-lg);\n  box-shadow: var(--card-shadow-hover);\n}\n\n.user-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 16px;\n  gap: 12px;\n  background: linear-gradient(135deg, var(--neutral-50) 0%, var(--neutral-100) 100%);\n}\n\n.user-avatar-large[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n  width: 40px;\n  height: 40px;\n  color: var(--primary-color);\n}\n\n.user-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n\n.username[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--primary-dark);\n  font-size: 14px;\n}\n\n.user-role[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--neutral-500);\n}\n\n.logout-button[_ngcontent-%COMP%] {\n  color: var(--error-color);\n  transition: var(--transition);\n}\n\n.logout-button[_ngcontent-%COMP%]:hover {\n  background-color: rgba(239, 68, 68, 0.1);\n}\n\n\n\n.sidenav-container[_ngcontent-%COMP%] {\n  flex: 1;\n  background-color: var(--background-color);\n}\n\n.modern-sidenav[_ngcontent-%COMP%] {\n  width: 280px;\n  background: var(--surface-color);\n  border-right: 1px solid var(--neutral-200);\n  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);\n}\n\n.sidenav-header[_ngcontent-%COMP%] {\n  padding: 24px 20px 16px;\n  border-bottom: 1px solid var(--neutral-200);\n  background: linear-gradient(135deg, var(--neutral-50) 0%, var(--neutral-100) 100%);\n}\n\n.sidenav-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--primary-dark);\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n\n\n\n.nav-list[_ngcontent-%COMP%] {\n  padding: 16px 0;\n}\n\n.nav-item[_ngcontent-%COMP%] {\n  margin: 4px 16px;\n  border-radius: var(--border-radius);\n  transition: var(--transition);\n  position: relative;\n  overflow: hidden;\n  min-height: 48px !important;\n  height: 48px !important;\n}\n\n.nav-item[_ngcontent-%COMP%]:hover {\n  background: linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(30, 64, 175, 0.04) 100%);\n  transform: translateX(4px);\n}\n\n.nav-item.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(30, 64, 175, 0.08) 100%);\n  color: var(--primary-color);\n  font-weight: 600;\n}\n\n.nav-item.active[_ngcontent-%COMP%]   .nav-indicator[_ngcontent-%COMP%] {\n  width: 4px;\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);\n}\n\n.nav-item-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  width: 100%;\n  padding: 0 16px;\n}\n\n.nav-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--neutral-500);\n  transition: var(--transition);\n}\n\n.nav-item[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%], \n.nav-item.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n  transform: scale(1.1);\n}\n\n.nav-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n  letter-spacing: 0.3px;\n}\n\n.nav-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 0;\n  background: transparent;\n  transition: var(--transition);\n  border-radius: 0 4px 4px 0;\n}\n\n\n\n.main-content[_ngcontent-%COMP%] {\n  background-color: var(--background-color);\n}\n\n.content-wrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  min-height: 100%;\n  animation: fadeIn 0.5s ease-out;\n}\n\n.login-wrapper[_ngcontent-%COMP%] {\n  height: 100vh;\n  width: 100vw;\n}\n\n\n\n@media (max-width: 768px) {\n  .modern-toolbar[_ngcontent-%COMP%] {\n    padding: 0 12px;\n  }\n  .brand-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .content-wrapper[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .modern-sidenav[_ngcontent-%COMP%] {\n    width: 260px;\n  }\n}\n@media (max-width: 480px) {\n  .content-wrapper[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvYXBwLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNFLGFBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7QUFBTjs7QUFHSSxtQkFBQTtBQUNBO0VBQ0UsdUZBQUE7RUFDQSxZQUFBO0VBQ0EseUNBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLGVBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtBQUFOOztBQUdJO0VBQ0UsaUJBQUE7RUFDQSw2QkFBQTtBQUFOOztBQUdJO0VBQ0UsMENBQUE7RUFDQSxxQkFBQTtBQUFOOztBQUdJO0VBQ0UsY0FBQTtBQUFOOztBQUdJO0VBQ0UsNkJBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJO0VBQ0UsMENBQUE7RUFDQSxzQkFBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0ksdUJBQUE7QUFDQTtFQUNFLGVBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0FBQU47O0FBR0k7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsU0FBQTtFQUNBLGtGQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSwyQkFBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtFQUNBLDBCQUFBO0VBQ0EsZUFBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLHlCQUFBO0FBQU47O0FBR0k7RUFDRSx5QkFBQTtFQUNBLDZCQUFBO0FBQU47O0FBR0k7RUFDRSx3Q0FBQTtBQUFOOztBQUdJLG1CQUFBO0FBQ0E7RUFDRSxPQUFBO0VBQ0EseUNBQUE7QUFBTjs7QUFHSTtFQUNFLFlBQUE7RUFDQSxnQ0FBQTtFQUNBLDBDQUFBO0VBQ0EseUNBQUE7QUFBTjs7QUFHSTtFQUNFLHVCQUFBO0VBQ0EsMkNBQUE7RUFDQSxrRkFBQTtBQUFOOztBQUdJO0VBQ0UsU0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxlQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtFQUNBLG1DQUFBO0VBQ0EsNkJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtBQUFOOztBQUdJO0VBQ0UsOEZBQUE7RUFDQSwwQkFBQTtBQUFOOztBQUdJO0VBQ0UsOEZBQUE7RUFDQSwyQkFBQTtFQUNBLGdCQUFBO0FBQU47O0FBR0k7RUFDRSxVQUFBO0VBQ0EsdUZBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsZUFBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EseUJBQUE7RUFDQSw2QkFBQTtBQUFOOztBQUdJOztFQUVFLDJCQUFBO0VBQ0EscUJBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FBQU47O0FBR0k7RUFDRSxrQkFBQTtFQUNBLE9BQUE7RUFDQSxNQUFBO0VBQ0EsU0FBQTtFQUNBLFFBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsMEJBQUE7QUFBTjs7QUFHSSxpQkFBQTtBQUNBO0VBQ0UseUNBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxnQkFBQTtFQUNBLCtCQUFBO0FBQU47O0FBR0k7RUFDRSxhQUFBO0VBQ0EsWUFBQTtBQUFOOztBQUdJLHNCQUFBO0FBQ0E7RUFDRTtJQUNFLGVBQUE7RUFBTjtFQUdJO0lBQ0UsYUFBQTtFQUROO0VBSUk7SUFDRSxhQUFBO0VBRk47RUFLSTtJQUNFLFlBQUE7RUFITjtBQUNGO0FBTUk7RUFDRTtJQUNFLGFBQUE7RUFKTjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgLmFwcC1jb250YWluZXIge1xuICAgICAgaGVpZ2h0OiAxMDB2aDtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIH1cblxuICAgIC8qIE1vZGVybiBUb29sYmFyICovXG4gICAgLm1vZGVybi10b29sYmFyIHtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHZhcigtLXByaW1hcnktY29sb3IpIDAlLCB2YXIoLS1wcmltYXJ5LWxpZ2h0KSAxMDAlKTtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMTUpO1xuICAgICAgei1pbmRleDogMTAwMDtcbiAgICAgIGhlaWdodDogNjRweDtcbiAgICAgIHBhZGRpbmc6IDAgMTZweDtcbiAgICB9XG5cbiAgICAudG9vbGJhci1icmFuZCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIGdhcDogOHB4O1xuICAgICAgbWFyZ2luLWxlZnQ6IDE2cHg7XG4gICAgfVxuXG4gICAgLmJyYW5kLWljb24ge1xuICAgICAgZm9udC1zaXplOiAyOHB4O1xuICAgICAgd2lkdGg6IDI4cHg7XG4gICAgICBoZWlnaHQ6IDI4cHg7XG4gICAgfVxuXG4gICAgLmJyYW5kLXRleHQge1xuICAgICAgZm9udC1zaXplOiAyMHB4O1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDtcbiAgICB9XG5cbiAgICAubWVudS1idXR0b24ge1xuICAgICAgbWFyZ2luLXJpZ2h0OiA4cHg7XG4gICAgICB0cmFuc2l0aW9uOiB2YXIoLS10cmFuc2l0aW9uKTtcbiAgICB9XG5cbiAgICAubWVudS1idXR0b246aG92ZXIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpO1xuICAgICAgdHJhbnNmb3JtOiBzY2FsZSgxLjEpO1xuICAgIH1cblxuICAgIC50b29sYmFyLXNwYWNlciB7XG4gICAgICBmbGV4OiAxIDEgYXV0bztcbiAgICB9XG5cbiAgICAubm90aWZpY2F0aW9uLWJ1dHRvbiwgLnVzZXItYnV0dG9uIHtcbiAgICAgIHRyYW5zaXRpb246IHZhcigtLXRyYW5zaXRpb24pO1xuICAgICAgbWFyZ2luLWxlZnQ6IDhweDtcbiAgICB9XG5cbiAgICAubm90aWZpY2F0aW9uLWJ1dHRvbjpob3ZlciwgLnVzZXItYnV0dG9uOmhvdmVyIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKTtcbiAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4wNSk7XG4gICAgfVxuXG4gICAgLnVzZXItYXZhdGFyIG1hdC1pY29uIHtcbiAgICAgIGZvbnQtc2l6ZTogMzJweDtcbiAgICAgIHdpZHRoOiAzMnB4O1xuICAgICAgaGVpZ2h0OiAzMnB4O1xuICAgIH1cblxuICAgIC8qIEVuaGFuY2VkIFVzZXIgTWVudSAqL1xuICAgIC51c2VyLW1lbnUge1xuICAgICAgbWFyZ2luLXRvcDogOHB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cy1sZyk7XG4gICAgICBib3gtc2hhZG93OiB2YXIoLS1jYXJkLXNoYWRvdy1ob3Zlcik7XG4gICAgfVxuXG4gICAgLnVzZXItaW5mbyB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIHBhZGRpbmc6IDE2cHg7XG4gICAgICBnYXA6IDEycHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1uZXV0cmFsLTUwKSAwJSwgdmFyKC0tbmV1dHJhbC0xMDApIDEwMCUpO1xuICAgIH1cblxuICAgIC51c2VyLWF2YXRhci1sYXJnZSBtYXQtaWNvbiB7XG4gICAgICBmb250LXNpemU6IDQwcHg7XG4gICAgICB3aWR0aDogNDBweDtcbiAgICAgIGhlaWdodDogNDBweDtcbiAgICAgIGNvbG9yOiB2YXIoLS1wcmltYXJ5LWNvbG9yKTtcbiAgICB9XG5cbiAgICAudXNlci1kZXRhaWxzIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIH1cblxuICAgIC51c2VybmFtZSB7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktZGFyayk7XG4gICAgICBmb250LXNpemU6IDE0cHg7XG4gICAgfVxuXG4gICAgLnVzZXItcm9sZSB7XG4gICAgICBmb250LXNpemU6IDEycHg7XG4gICAgICBjb2xvcjogdmFyKC0tbmV1dHJhbC01MDApO1xuICAgIH1cblxuICAgIC5sb2dvdXQtYnV0dG9uIHtcbiAgICAgIGNvbG9yOiB2YXIoLS1lcnJvci1jb2xvcik7XG4gICAgICB0cmFuc2l0aW9uOiB2YXIoLS10cmFuc2l0aW9uKTtcbiAgICB9XG5cbiAgICAubG9nb3V0LWJ1dHRvbjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDIzOSwgNjgsIDY4LCAwLjEpO1xuICAgIH1cblxuICAgIC8qIE1vZGVybiBTaWRlbmF2ICovXG4gICAgLnNpZGVuYXYtY29udGFpbmVyIHtcbiAgICAgIGZsZXg6IDE7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yKTtcbiAgICB9XG5cbiAgICAubW9kZXJuLXNpZGVuYXYge1xuICAgICAgd2lkdGg6IDI4MHB4O1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1jb2xvcik7XG4gICAgICBib3JkZXItcmlnaHQ6IDFweCBzb2xpZCB2YXIoLS1uZXV0cmFsLTIwMCk7XG4gICAgICBib3gtc2hhZG93OiAycHggMCA4cHggcmdiYSgwLCAwLCAwLCAwLjA1KTtcbiAgICB9XG5cbiAgICAuc2lkZW5hdi1oZWFkZXIge1xuICAgICAgcGFkZGluZzogMjRweCAyMHB4IDE2cHg7XG4gICAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgdmFyKC0tbmV1dHJhbC0yMDApO1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgdmFyKC0tbmV1dHJhbC01MCkgMCUsIHZhcigtLW5ldXRyYWwtMTAwKSAxMDAlKTtcbiAgICB9XG5cbiAgICAuc2lkZW5hdi1oZWFkZXIgaDMge1xuICAgICAgbWFyZ2luOiAwO1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGNvbG9yOiB2YXIoLS1wcmltYXJ5LWRhcmspO1xuICAgICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICAgIGxldHRlci1zcGFjaW5nOiAxcHg7XG4gICAgfVxuXG4gICAgLyogRW5oYW5jZWQgTmF2aWdhdGlvbiAqL1xuICAgIC5uYXYtbGlzdCB7XG4gICAgICBwYWRkaW5nOiAxNnB4IDA7XG4gICAgfVxuXG4gICAgLm5hdi1pdGVtIHtcbiAgICAgIG1hcmdpbjogNHB4IDE2cHg7XG4gICAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1ib3JkZXItcmFkaXVzKTtcbiAgICAgIHRyYW5zaXRpb246IHZhcigtLXRyYW5zaXRpb24pO1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgIG1pbi1oZWlnaHQ6IDQ4cHggIWltcG9ydGFudDtcbiAgICAgIGhlaWdodDogNDhweCAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC5uYXYtaXRlbTpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDU5LCAxMzAsIDI0NiwgMC4wOCkgMCUsIHJnYmEoMzAsIDY0LCAxNzUsIDAuMDQpIDEwMCUpO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDRweCk7XG4gICAgfVxuXG4gICAgLm5hdi1pdGVtLmFjdGl2ZSB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDU5LCAxMzAsIDI0NiwgMC4xMikgMCUsIHJnYmEoMzAsIDY0LCAxNzUsIDAuMDgpIDEwMCUpO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICB9XG5cbiAgICAubmF2LWl0ZW0uYWN0aXZlIC5uYXYtaW5kaWNhdG9yIHtcbiAgICAgIHdpZHRoOiA0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1wcmltYXJ5LWNvbG9yKSAwJSwgdmFyKC0tcHJpbWFyeS1saWdodCkgMTAwJSk7XG4gICAgfVxuXG4gICAgLm5hdi1pdGVtLWNvbnRlbnQge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDE2cHg7XG4gICAgICB3aWR0aDogMTAwJTtcbiAgICAgIHBhZGRpbmc6IDAgMTZweDtcbiAgICB9XG5cbiAgICAubmF2LWljb24ge1xuICAgICAgZm9udC1zaXplOiAyMHB4O1xuICAgICAgd2lkdGg6IDIwcHg7XG4gICAgICBoZWlnaHQ6IDIwcHg7XG4gICAgICBjb2xvcjogdmFyKC0tbmV1dHJhbC01MDApO1xuICAgICAgdHJhbnNpdGlvbjogdmFyKC0tdHJhbnNpdGlvbik7XG4gICAgfVxuXG4gICAgLm5hdi1pdGVtOmhvdmVyIC5uYXYtaWNvbixcbiAgICAubmF2LWl0ZW0uYWN0aXZlIC5uYXYtaWNvbiB7XG4gICAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XG4gICAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMSk7XG4gICAgfVxuXG4gICAgLm5hdi10ZXh0IHtcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XG4gICAgfVxuXG4gICAgLm5hdi1pbmRpY2F0b3Ige1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgbGVmdDogMDtcbiAgICAgIHRvcDogMDtcbiAgICAgIGJvdHRvbTogMDtcbiAgICAgIHdpZHRoOiAwO1xuICAgICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgICB0cmFuc2l0aW9uOiB2YXIoLS10cmFuc2l0aW9uKTtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDAgNHB4IDRweCAwO1xuICAgIH1cblxuICAgIC8qIE1haW4gQ29udGVudCAqL1xuICAgIC5tYWluLWNvbnRlbnQge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYmFja2dyb3VuZC1jb2xvcik7XG4gICAgfVxuXG4gICAgLmNvbnRlbnQtd3JhcHBlciB7XG4gICAgICBwYWRkaW5nOiAyNHB4O1xuICAgICAgbWluLWhlaWdodDogMTAwJTtcbiAgICAgIGFuaW1hdGlvbjogZmFkZUluIDAuNXMgZWFzZS1vdXQ7XG4gICAgfVxuXG4gICAgLmxvZ2luLXdyYXBwZXIge1xuICAgICAgaGVpZ2h0OiAxMDB2aDtcbiAgICAgIHdpZHRoOiAxMDB2dztcbiAgICB9XG5cbiAgICAvKiBSZXNwb25zaXZlIFN0eWxlcyAqL1xuICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAgICAgLm1vZGVybi10b29sYmFyIHtcbiAgICAgICAgcGFkZGluZzogMCAxMnB4O1xuICAgICAgfVxuICAgICAgXG4gICAgICAuYnJhbmQtdGV4dCB7XG4gICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICB9XG4gICAgICBcbiAgICAgIC5jb250ZW50LXdyYXBwZXIge1xuICAgICAgICBwYWRkaW5nOiAxNnB4O1xuICAgICAgfVxuICAgICAgXG4gICAgICAubW9kZXJuLXNpZGVuYXYge1xuICAgICAgICB3aWR0aDogMjYwcHg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgQG1lZGlhIChtYXgtd2lkdGg6IDQ4MHB4KSB7XG4gICAgICAuY29udGVudC13cmFwcGVyIHtcbiAgICAgICAgcGFkZGluZzogMTJweDtcbiAgICAgIH1cbiAgICB9XG4gICJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 289:
/*!*******************************!*\
  !*** ./src/app/app.config.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   appConfig: () => (/* binding */ appConfig)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _angular_platform_browser_animations_async__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/platform-browser/animations/async */ 6970);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/platform-browser/animations */ 3835);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/cdk/layout */ 7912);
/* harmony import */ var _app_routes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.routes */ 2181);
/* harmony import */ var _interceptors_auth_interceptor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./interceptors/auth.interceptor */ 472);
/* harmony import */ var _core_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./core/abstractions/logger.interface */ 4711);
/* harmony import */ var _core_abstractions_configuration_interface__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./core/abstractions/configuration.interface */ 9399);
/* harmony import */ var _core_abstractions_http_client_interface__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./core/abstractions/http-client.interface */ 4609);
/* harmony import */ var _core_abstractions_notification_interface__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./core/abstractions/notification.interface */ 9988);
/* harmony import */ var _core_services_console_logger_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./core/services/console-logger.service */ 4192);
/* harmony import */ var _core_services_configuration_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./core/services/configuration.service */ 9550);
/* harmony import */ var _core_services_http_client_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./core/services/http-client.service */ 2880);
/* harmony import */ var _core_services_notification_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./core/services/notification.service */ 5567);









// Professional service providers








const appConfig = {
  providers: [(0,_angular_router__WEBPACK_IMPORTED_MODULE_10__.provideRouter)(_app_routes__WEBPACK_IMPORTED_MODULE_0__.routes), (0,_angular_common_http__WEBPACK_IMPORTED_MODULE_11__.provideHttpClient)((0,_angular_common_http__WEBPACK_IMPORTED_MODULE_11__.withInterceptorsFromDi)()), (0,_angular_platform_browser_animations_async__WEBPACK_IMPORTED_MODULE_12__.provideAnimationsAsync)(), (0,_angular_core__WEBPACK_IMPORTED_MODULE_13__.importProvidersFrom)(_angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_14__.BrowserAnimationsModule, _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_15__.MatSnackBarModule, _angular_cdk_layout__WEBPACK_IMPORTED_MODULE_16__.LayoutModule), {
    provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_11__.HTTP_INTERCEPTORS,
    useClass: _interceptors_auth_interceptor__WEBPACK_IMPORTED_MODULE_1__.AuthInterceptor,
    multi: true
  },
  // Professional service dependencies
  {
    provide: _core_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_2__.LOGGER_SERVICE_TOKEN,
    useClass: _core_services_console_logger_service__WEBPACK_IMPORTED_MODULE_6__.ConsoleLoggerService
  }, {
    provide: _core_abstractions_configuration_interface__WEBPACK_IMPORTED_MODULE_3__.CONFIGURATION_SERVICE_TOKEN,
    useClass: _core_services_configuration_service__WEBPACK_IMPORTED_MODULE_7__.ConfigurationService
  }, {
    provide: _core_abstractions_http_client_interface__WEBPACK_IMPORTED_MODULE_4__.HTTP_CLIENT_TOKEN,
    useClass: _core_services_http_client_service__WEBPACK_IMPORTED_MODULE_8__.HttpClientService
  }, {
    provide: _core_abstractions_notification_interface__WEBPACK_IMPORTED_MODULE_5__.NOTIFICATION_SERVICE_TOKEN,
    useClass: _core_services_notification_service__WEBPACK_IMPORTED_MODULE_9__.NotificationService
  }]
};

/***/ }),

/***/ 2181:
/*!*******************************!*\
  !*** ./src/app/app.routes.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _components_companies_companies_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/companies/companies.component */ 2913);
/* harmony import */ var _components_workers_workers_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/workers/workers.component */ 6345);
/* harmony import */ var _components_worker_classes_worker_classes_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/worker-classes/worker-classes.component */ 5905);
/* harmony import */ var _components_limit_resolution_limit_resolution_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/limit-resolution/limit-resolution.component */ 403);
/* harmony import */ var _components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/dashboard/dashboard.component */ 4441);
/* harmony import */ var _components_login_login_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/login/login.component */ 205);
/* harmony import */ var _guards_auth_guard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./guards/auth.guard */ 1620);







const routes = [{
  path: 'login',
  component: _components_login_login_component__WEBPACK_IMPORTED_MODULE_5__.LoginComponent
}, {
  path: '',
  redirectTo: '/dashboard',
  pathMatch: 'full'
}, {
  path: 'dashboard',
  component: _components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_4__.DashboardComponent,
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_6__.AuthGuard]
}, {
  path: 'companies',
  component: _components_companies_companies_component__WEBPACK_IMPORTED_MODULE_0__.CompaniesComponent,
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_6__.AuthGuard]
}, {
  path: 'workers',
  component: _components_workers_workers_component__WEBPACK_IMPORTED_MODULE_1__.WorkersComponent,
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_6__.AuthGuard]
}, {
  path: 'worker-classes',
  component: _components_worker_classes_worker_classes_component__WEBPACK_IMPORTED_MODULE_2__.WorkerClassesComponent,
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_6__.AuthGuard]
}, {
  path: 'limit-resolution',
  component: _components_limit_resolution_limit_resolution_component__WEBPACK_IMPORTED_MODULE_3__.LimitResolutionComponent,
  canActivate: [_guards_auth_guard__WEBPACK_IMPORTED_MODULE_6__.AuthGuard]
}, {
  path: '**',
  redirectTo: '/login'
}];

/***/ }),

/***/ 2913:
/*!*************************************************************!*\
  !*** ./src/app/components/companies/companies.component.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompaniesComponent: () => (/* binding */ CompaniesComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/table */ 7697);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/dialog */ 2587);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/form-field */ 4950);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/tooltip */ 640);
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/paginator */ 4624);
/* harmony import */ var _shared_advanced_search_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../shared/advanced-search.component */ 1233);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services */ 8379);


























function CompaniesComponent_mat_header_cell_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 26)(1, "div", 27)(2, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "business_center");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Company Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function CompaniesComponent_mat_cell_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 30)(1, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const company_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", company_r1.name, " ");
  }
}
function CompaniesComponent_mat_header_cell_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 26)(1, "div", 27)(2, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "attach_money");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Billing Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function CompaniesComponent_mat_cell_24_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 33)(1, "mat-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const company_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("$", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](5, 1, company_r2.billingLimit, "1.2-2"), "");
  }
}
function CompaniesComponent_mat_cell_24_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 36)(1, "mat-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "all_inclusive");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "No Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function CompaniesComponent_mat_cell_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, CompaniesComponent_mat_cell_24_div_1_Template, 6, 4, "div", 32)(2, CompaniesComponent_mat_cell_24_ng_template_2_Template, 5, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const company_r2 = ctx.$implicit;
    const noLimit_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", company_r2.billingLimit)("ngIfElse", noLimit_r3);
  }
}
function CompaniesComponent_mat_header_cell_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 26)(1, "div", 27)(2, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "people");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Workers");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function CompaniesComponent_mat_cell_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 30)(1, "div", 38)(2, "mat-icon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "person");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const company_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](company_r4.workerCount);
  }
}
function CompaniesComponent_mat_header_cell_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 41)(1, "div", 27)(2, "mat-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function CompaniesComponent_mat_cell_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 42)(1, "div", 43)(2, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function CompaniesComponent_mat_cell_30_Template_button_click_2_listener() {
      const company_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r6.editCompany(company_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "edit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function CompaniesComponent_mat_cell_30_Template_button_click_5_listener() {
      const company_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r6.deleteCompany(company_r6.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "delete");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
}
function CompaniesComponent_mat_header_row_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "mat-header-row", 46);
  }
}
function CompaniesComponent_mat_row_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "mat-row", 47);
  }
}
function CompaniesComponent_span_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" (filtered from ", ctx_r6.companies.length, " total) ");
  }
}
function CompaniesComponent_mat_card_37_mat_error_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Name is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function CompaniesComponent_mat_card_37_mat_error_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Billing limit must be greater than 0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function CompaniesComponent_mat_card_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-card", 49)(1, "mat-card-header")(2, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "mat-card-content")(5, "form", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function CompaniesComponent_mat_card_37_Template_form_ngSubmit_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r6.saveCompany());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 51)(7, "mat-form-field", 52)(8, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "input", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, CompaniesComponent_mat_card_37_mat_error_11_Template, 2, 0, "mat-error", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 51)(13, "mat-form-field", 52)(14, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "Billing Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18, "Leave empty for no limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](19, CompaniesComponent_mat_card_37_mat_error_19_Template, 2, 0, "mat-error", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "div", 56)(21, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function CompaniesComponent_mat_card_37_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r6.cancelForm());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r6.editingCompany ? "Edit Company" : "Add New Company");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx_r6.companyForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_3_0 = ctx_r6.companyForm.get("name")) == null ? null : tmp_3_0.hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_4_0 = ctx_r6.companyForm.get("billingLimit")) == null ? null : tmp_4_0.hasError("min"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r6.companyForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r6.editingCompany ? "Update" : "Save", " ");
  }
}
class CompaniesComponent {
  constructor(companyService, searchService, fb, snackBar) {
    this.companyService = companyService;
    this.searchService = searchService;
    this.fb = fb;
    this.snackBar = snackBar;
    this.companies = [];
    this.filteredCompanies = [];
    this.displayedColumns = ['name', 'billingLimit', 'workerCount', 'actions'];
    this.showForm = false;
    this.editingCompany = null;
    // Search functionality
    this.searchFields = [{
      key: 'name',
      label: 'Company Name',
      type: 'string',
      searchable: true
    }, {
      key: 'billingLimit',
      label: 'Billing Limit',
      type: 'number',
      searchable: true
    }, {
      key: 'workerCount',
      label: 'Worker Count',
      type: 'number',
      searchable: false
    }];
    this.searchSuggestions = [];
    this.searchResult = {
      data: [],
      totalCount: 0,
      page: 1,
      pageSize: 10,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false
    };
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    this.companyForm = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      billingLimit: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.min(0.01)]]
    });
  }
  ngOnInit() {
    this.loadCompanies();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadCompanies() {
    this.companyService.getCompanies().subscribe({
      next: companies => {
        this.companies = companies;
        this.filteredCompanies = companies;
        this.updateSearchSuggestions();
        this.performSearch({
          searchTerm: '',
          filters: [],
          sortField: '',
          sortDirection: 'asc',
          page: 1,
          pageSize: 10
        });
        console.log('Loaded companies:', companies);
      },
      error: error => {
        this.snackBar.open('Error loading companies', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading companies:', error);
      }
    });
  }
  // Search functionality methods
  onSearchChange(criteria) {
    this.performSearch(criteria);
  }
  onSuggestionRequested(searchTerm) {
    this.updateSearchSuggestions(searchTerm);
  }
  performSearch(criteria) {
    const searchableFields = this.searchFields.filter(field => field.searchable).map(field => field.key);
    this.searchResult = this.searchService.performClientSearch(this.companies, searchableFields, criteria);
    this.filteredCompanies = this.searchResult.data;
  }
  updateSearchSuggestions(searchTerm) {
    const searchableFields = this.searchFields.filter(field => field.searchable && field.type === 'string').map(field => field.key);
    this.searchSuggestions = this.searchService.getSearchSuggestions(this.companies, searchableFields, searchTerm || '');
  }
  openDialog() {
    this.showForm = true;
    this.editingCompany = null;
    this.companyForm.reset();
  }
  editCompany(company) {
    this.showForm = true;
    this.editingCompany = company;
    this.companyForm.patchValue({
      name: company.name,
      billingLimit: company.billingLimit
    });
  }
  cancelForm() {
    this.showForm = false;
    this.editingCompany = null;
    this.companyForm.reset();
  }
  saveCompany() {
    if (this.companyForm.valid) {
      const formValue = this.companyForm.value;
      const companyData = {
        name: formValue.name,
        billingLimit: formValue.billingLimit || null
      };
      if (this.editingCompany) {
        this.companyService.updateCompany(this.editingCompany.id, companyData).subscribe({
          next: () => {
            this.snackBar.open('Company updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadCompanies();
            this.cancelForm();
          },
          error: error => {
            this.snackBar.open('Error updating company', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating company:', error);
          }
        });
      } else {
        this.companyService.createCompany(companyData).subscribe({
          next: () => {
            this.snackBar.open('Company created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadCompanies();
            this.cancelForm();
          },
          error: error => {
            this.snackBar.open('Error creating company', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating company:', error);
          }
        });
      }
    }
  }
  deleteCompany(id) {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companyService.deleteCompany(id).subscribe({
        next: () => {
          this.snackBar.open('Company deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadCompanies();
        },
        error: error => {
          this.snackBar.open('Error deleting company', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting company:', error);
        }
      });
    }
  }
  static {
    this.ɵfac = function CompaniesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || CompaniesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.CompanyService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.SearchService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__.MatSnackBar));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: CompaniesComponent,
      selectors: [["app-companies"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      decls: 38,
      vars: 9,
      consts: [["noLimit", ""], [1, "companies-container"], [1, "header"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["placeholder", "Search companies by name, billing limit...", 3, "searchChange", "suggestionRequested", "searchFields", "suggestions"], [1, "data-table-card", "scale-in"], [1, "table-header"], [1, "table-title"], [1, "title-icon"], [1, "table-subtitle"], [1, "table-container"], [1, "enhanced-table", "companies-table", 3, "dataSource"], ["matColumnDef", "name"], ["class", "header-cell", 4, "matHeaderCellDef"], ["class", "data-cell", 4, "matCellDef"], ["matColumnDef", "billingLimit"], ["matColumnDef", "workerCount"], ["matColumnDef", "actions"], ["class", "header-cell actions-header", 4, "matHeaderCellDef"], ["class", "data-cell actions-cell", 4, "matCellDef"], ["class", "table-header-row", 4, "matHeaderRowDef"], ["class", "table-data-row", 4, "matRowDef", "matRowDefColumns"], [1, "search-results-summary"], [1, "results-text"], ["class", "filtered-text", 4, "ngIf"], ["class", "form-card", 4, "ngIf"], [1, "header-cell"], [1, "header-content"], [1, "column-icon"], [1, "column-title"], [1, "data-cell"], [1, "cell-content", "primary-text"], ["class", "limit-badge", 4, "ngIf", "ngIfElse"], [1, "limit-badge"], [1, "limit-icon"], [1, "limit-amount"], [1, "no-limit-badge"], [1, "no-limit-icon"], [1, "count-badge"], [1, "count-icon"], [1, "count-number"], [1, "header-cell", "actions-header"], [1, "data-cell", "actions-cell"], [1, "action-buttons"], ["mat-icon-button", "", "matTooltip", "Edit Company", 1, "action-btn", "edit-btn", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Delete Company", 1, "action-btn", "delete-btn", 3, "click"], [1, "table-header-row"], [1, "table-data-row"], [1, "filtered-text"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "name", "required", ""], [4, "ngIf"], ["matInput", "", "type", "number", "step", "0.01", "formControlName", "billingLimit"], [1, "form-actions"], ["type", "button", "mat-button", "", 3, "click"], ["type", "submit", "mat-raised-button", "", "color", "primary", 3, "disabled"]],
      template: function CompaniesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 1)(1, "div", 2)(2, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Companies");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function CompaniesComponent_Template_button_click_4_listener() {
            return ctx.openDialog();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "add");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, " Add Company ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "app-advanced-search", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("searchChange", function CompaniesComponent_Template_app_advanced_search_searchChange_8_listener($event) {
            return ctx.onSearchChange($event);
          })("suggestionRequested", function CompaniesComponent_Template_app_advanced_search_suggestionRequested_8_listener($event) {
            return ctx.onSuggestionRequested($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "mat-card", 5)(10, "mat-card-header", 6)(11, "mat-card-title", 7)(12, "mat-icon", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "business");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, " Companies Directory ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "mat-card-subtitle", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16, " Manage your business partners and clients ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 10)(18, "mat-table", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](19, 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](20, CompaniesComponent_mat_header_cell_20_Template, 6, 0, "mat-header-cell", 13)(21, CompaniesComponent_mat_cell_21_Template, 3, 1, "mat-cell", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](22, 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](23, CompaniesComponent_mat_header_cell_23_Template, 6, 0, "mat-header-cell", 13)(24, CompaniesComponent_mat_cell_24_Template, 4, 2, "mat-cell", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](25, 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](26, CompaniesComponent_mat_header_cell_26_Template, 6, 0, "mat-header-cell", 13)(27, CompaniesComponent_mat_cell_27_Template, 6, 1, "mat-cell", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](28, 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](29, CompaniesComponent_mat_header_cell_29_Template, 6, 0, "mat-header-cell", 18)(30, CompaniesComponent_mat_cell_30_Template, 8, 0, "mat-cell", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](31, CompaniesComponent_mat_header_row_31_Template, 1, 0, "mat-header-row", 20)(32, CompaniesComponent_mat_row_32_Template, 1, 0, "mat-row", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "div", 22)(34, "span", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](35);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](36, CompaniesComponent_span_36_Template, 2, 1, "span", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](37, CompaniesComponent_mat_card_37_Template, 25, 6, "mat-card", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("searchFields", ctx.searchFields)("suggestions", ctx.searchSuggestions);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("dataSource", ctx.filteredCompanies);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matHeaderRowDef", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matRowDefColumns", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" Showing ", ctx.filteredCompanies.length, " of ", ctx.companies.length, " companies ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.searchResult.totalCount < ctx.companies.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.showForm);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.DecimalPipe, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatTableModule, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatTable, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatColumnDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderRow, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatRow, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatIconButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIcon, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_10__.MatDialogModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatHint, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatError, _angular_material_input__WEBPACK_IMPORTED_MODULE_12__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_12__.MatInput, _angular_material_card__WEBPACK_IMPORTED_MODULE_13__.MatCardModule, _angular_material_card__WEBPACK_IMPORTED_MODULE_13__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_13__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_13__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_13__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_13__.MatCardTitle, _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__.MatSnackBarModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_14__.MatTooltipModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_14__.MatTooltip, _angular_material_paginator__WEBPACK_IMPORTED_MODULE_15__.MatPaginatorModule, _shared_advanced_search_component__WEBPACK_IMPORTED_MODULE_0__.AdvancedSearchComponent],
      styles: [".companies-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: var(--surface-background);\n  min-height: 100vh;\n  background: linear-gradient(135deg, var(--neutral-50) 0%, var(--neutral-100) 50%, var(--neutral-50) 100%);\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  padding: 0 8px;\n  background: var(--surface-color);\n  border-radius: var(--border-radius-lg);\n  padding: 20px 24px;\n  box-shadow: var(--card-shadow);\n  border: 1px solid var(--neutral-200);\n}\n\n.header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2rem;\n  font-weight: 700;\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n\n\n.data-table-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n  margin-bottom: 24px;\n}\n\n.table-header[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);\n  color: white !important;\n  padding: 20px 24px 16px;\n  border-radius: var(--border-radius) var(--border-radius) 0 0;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n\n.table-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: white !important;\n  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n\n.title-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n\n.table-subtitle[_ngcontent-%COMP%] {\n  margin: 8px 0 0 40px;\n  font-size: 0.95rem;\n  opacity: 0.9;\n  color: white !important;\n}\n\n.table-container[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n\n\n\n.enhanced-table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: white;\n}\n\n.header-cell[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%) !important;\n  border-bottom: 2px solid var(--primary-dark);\n  font-weight: 600;\n  color: white !important;\n  padding: 16px 12px !important;\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n\n.header-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: white !important;\n}\n\n.column-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: rgba(255, 255, 255, 0.9) !important;\n}\n\n.column-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.875rem;\n  letter-spacing: 0.025em;\n  color: white !important;\n}\n\n.data-cell[_ngcontent-%COMP%] {\n  padding: 16px 12px !important;\n  border-bottom: 1px solid var(--neutral-100);\n  vertical-align: top;\n}\n\n.cell-content[_ngcontent-%COMP%] {\n  line-height: 1.5;\n}\n\n.primary-text[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n\n.secondary-text[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.875rem;\n  max-width: 200px;\n  word-wrap: break-word;\n}\n\n.contact-link[_ngcontent-%COMP%] {\n  color: #3b82f6;\n  text-decoration: none;\n  transition: color 0.2s;\n  font-size: 0.875rem;\n}\n\n.contact-link[_ngcontent-%COMP%]:hover {\n  color: #1d4ed8;\n  text-decoration: underline;\n}\n\n\n\n.limit-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #10b981 0%, #059669 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);\n}\n\n.no-limit-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);\n}\n\n.limit-icon[_ngcontent-%COMP%], .no-limit-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.limit-amount[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n\n\n\n.count-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);\n}\n\n.count-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.count-number[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n\n\n\n.actions-header[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 120px;\n}\n\n.actions-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 120px;\n}\n\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 4px;\n}\n\n.action-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  transition: all 0.2s;\n}\n\n.edit-btn[_ngcontent-%COMP%] {\n  color: #059669;\n  background: rgba(5, 150, 105, 0.1);\n}\n\n.edit-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(5, 150, 105, 0.2);\n  transform: translateY(-1px);\n}\n\n.delete-btn[_ngcontent-%COMP%] {\n  color: #dc2626;\n  background: rgba(220, 38, 38, 0.1);\n}\n\n.delete-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(220, 38, 38, 0.2);\n  transform: translateY(-1px);\n}\n\n\n\n.table-header-row[_ngcontent-%COMP%] {\n  background: var(--neutral-50);\n}\n\n.table-data-row[_ngcontent-%COMP%] {\n  transition: background-color 0.2s;\n}\n\n.table-data-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--neutral-50);\n}\n\n.table-data-row[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #fefefe;\n}\n\n\n\n.form-card[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n\n.form-row[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n  margin-top: 24px;\n  padding-top: 20px;\n  border-top: 1px solid var(--neutral-200);\n}\n\n\n\n@media (max-width: 768px) {\n  .companies-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 16px;\n  }\n  .table-title[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n  .title-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n    width: 24px;\n    height: 24px;\n  }\n  .column-icon[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .secondary-text[_ngcontent-%COMP%] {\n    max-width: 150px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9jb21wYW5pZXMvY29tcGFuaWVzLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNFLGFBQUE7RUFDQSxxQ0FBQTtFQUNBLGlCQUFBO0VBQ0EseUdBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0VBQ0EsZ0NBQUE7RUFDQSxzQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7RUFDQSxvQ0FBQTtBQUFOOztBQUdJO0VBQ0UsU0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLHNGQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLHFCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxtQkFBQTtFQUNBLHlDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0Usc0ZBQUE7RUFDQSx1QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNERBQUE7RUFDQSx3Q0FBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxTQUFBO0VBQ0EsdUJBQUE7RUFDQSx5Q0FBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0k7RUFDRSxvQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLHVCQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtBQUFOOztBQUdJLDJCQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0EsaUJBQUE7QUFBTjs7QUFHSTtFQUNFLGtHQUFBO0VBQ0EsNENBQUE7RUFDQSxnQkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSxnQkFBQTtFQUNBLE1BQUE7RUFDQSxXQUFBO0FBQU47O0FBR0k7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0VBQ0EsdUJBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLDBDQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSx1QkFBQTtBQUFOOztBQUdJO0VBQ0UsNkJBQUE7RUFDQSwyQ0FBQTtFQUNBLG1CQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSxxQkFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSwwQkFBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2REFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLDZDQUFBO0FBQU47O0FBR0k7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2REFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLDZDQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2REFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLDZDQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJLG1CQUFBO0FBQ0E7RUFDRSxrQkFBQTtFQUNBLFlBQUE7QUFBTjs7QUFHSTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsUUFBQTtBQUFOOztBQUdJO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLG9CQUFBO0FBQU47O0FBR0k7RUFDRSxjQUFBO0VBQ0Esa0NBQUE7QUFBTjs7QUFHSTtFQUNFLGtDQUFBO0VBQ0EsMkJBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSxrQ0FBQTtBQUFOOztBQUdJO0VBQ0Usa0NBQUE7RUFDQSwyQkFBQTtBQUFOOztBQUdJLHNCQUFBO0FBQ0E7RUFDRSw2QkFBQTtBQUFOOztBQUdJO0VBQ0UsaUNBQUE7QUFBTjs7QUFHSTtFQUNFLG1DQUFBO0FBQU47O0FBR0k7RUFDRSx5QkFBQTtBQUFOOztBQUdJLGNBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSx5Q0FBQTtBQUFOOztBQUdJO0VBQ0UsbUJBQUE7QUFBTjs7QUFHSTtFQUNFLFdBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxTQUFBO0VBQ0EseUJBQUE7RUFDQSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0Esd0NBQUE7QUFBTjs7QUFHSSxzQkFBQTtBQUNBO0VBQ0U7SUFDRSxhQUFBO0VBQU47RUFHSTtJQUNFLHNCQUFBO0lBQ0EsdUJBQUE7SUFDQSxTQUFBO0VBRE47RUFJSTtJQUNFLGtCQUFBO0VBRk47RUFLSTtJQUNFLGVBQUE7SUFDQSxXQUFBO0lBQ0EsWUFBQTtFQUhOO0VBTUk7SUFDRSxhQUFBO0VBSk47RUFPSTtJQUNFLGdCQUFBO0VBTE47QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgIC5jb21wYW5pZXMtY29udGFpbmVyIHtcbiAgICAgIHBhZGRpbmc6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdXJmYWNlLWJhY2tncm91bmQpO1xuICAgICAgbWluLWhlaWdodDogMTAwdmg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1uZXV0cmFsLTUwKSAwJSwgdmFyKC0tbmV1dHJhbC0xMDApIDUwJSwgdmFyKC0tbmV1dHJhbC01MCkgMTAwJSk7XG4gICAgfVxuXG4gICAgLmhlYWRlciB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIG1hcmdpbi1ib3R0b206IDMycHg7XG4gICAgICBwYWRkaW5nOiAwIDhweDtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLXN1cmZhY2UtY29sb3IpO1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cy1sZyk7XG4gICAgICBwYWRkaW5nOiAyMHB4IDI0cHg7XG4gICAgICBib3gtc2hhZG93OiB2YXIoLS1jYXJkLXNoYWRvdyk7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1uZXV0cmFsLTIwMCk7XG4gICAgfVxuXG4gICAgLmhlYWRlciBoMSB7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBmb250LXNpemU6IDJyZW07XG4gICAgICBmb250LXdlaWdodDogNzAwO1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgdmFyKC0tcHJpbWFyeS1jb2xvcikgMCUsIHZhcigtLXByaW1hcnktZGFyaykgMTAwJSk7XG4gICAgICAtd2Via2l0LWJhY2tncm91bmQtY2xpcDogdGV4dDtcbiAgICAgIC13ZWJraXQtdGV4dC1maWxsLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICAgIGJhY2tncm91bmQtY2xpcDogdGV4dDtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiAxMnB4O1xuICAgIH1cblxuICAgIC8qIEVuaGFuY2VkIFRhYmxlIENhcmQgKi9cbiAgICAuZGF0YS10YWJsZS1jYXJkIHtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gICAgICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgICBtYXJnaW4tYm90dG9tOiAyNHB4O1xuICAgIH1cblxuICAgIC50YWJsZS1oZWFkZXIge1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgdmFyKC0tcHJpbWFyeS1jb2xvcikgMCUsIHZhcigtLXByaW1hcnktZGFyaykgMTAwJSk7XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICAgIHBhZGRpbmc6IDIwcHggMjRweCAxNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cykgdmFyKC0tYm9yZGVyLXJhZGl1cykgMCAwO1xuICAgICAgYm94LXNoYWRvdzogMCAycHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgICB9XG5cbiAgICAudGFibGUtdGl0bGUge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDEycHg7XG4gICAgICBmb250LXNpemU6IDEuNXJlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICAgIHRleHQtc2hhZG93OiAwIDFweCAycHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICAgIH1cblxuICAgIC50aXRsZS1pY29uIHtcbiAgICAgIGZvbnQtc2l6ZTogMjhweDtcbiAgICAgIHdpZHRoOiAyOHB4O1xuICAgICAgaGVpZ2h0OiAyOHB4O1xuICAgIH1cblxuICAgIC50YWJsZS1zdWJ0aXRsZSB7XG4gICAgICBtYXJnaW46IDhweCAwIDAgNDBweDtcbiAgICAgIGZvbnQtc2l6ZTogMC45NXJlbTtcbiAgICAgIG9wYWNpdHk6IDAuOTtcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC50YWJsZS1jb250YWluZXIge1xuICAgICAgb3ZlcmZsb3cteDogYXV0bztcbiAgICB9XG5cbiAgICAvKiBFbmhhbmNlZCBUYWJsZSBTdHlsaW5nICovXG4gICAgLmVuaGFuY2VkLXRhYmxlIHtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgYmFja2dyb3VuZDogd2hpdGU7XG4gICAgfVxuXG4gICAgLmhlYWRlci1jZWxsIHtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHZhcigtLXByaW1hcnktY29sb3IpIDAlLCB2YXIoLS1wcmltYXJ5LWxpZ2h0KSAxMDAlKSAhaW1wb3J0YW50O1xuICAgICAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkIHZhcigtLXByaW1hcnktZGFyayk7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgICBwYWRkaW5nOiAxNnB4IDEycHggIWltcG9ydGFudDtcbiAgICAgIHBvc2l0aW9uOiBzdGlja3k7XG4gICAgICB0b3A6IDA7XG4gICAgICB6LWluZGV4OiAxMDtcbiAgICB9XG5cbiAgICAuaGVhZGVyLWNvbnRlbnQge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDhweDtcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC5jb2x1bW4taWNvbiB7XG4gICAgICBmb250LXNpemU6IDE4cHg7XG4gICAgICB3aWR0aDogMThweDtcbiAgICAgIGhlaWdodDogMThweDtcbiAgICAgIGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSkgIWltcG9ydGFudDtcbiAgICB9XG5cbiAgICAuY29sdW1uLXRpdGxlIHtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBmb250LXNpemU6IDAuODc1cmVtO1xuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuMDI1ZW07XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICB9XG5cbiAgICAuZGF0YS1jZWxsIHtcbiAgICAgIHBhZGRpbmc6IDE2cHggMTJweCAhaW1wb3J0YW50O1xuICAgICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLW5ldXRyYWwtMTAwKTtcbiAgICAgIHZlcnRpY2FsLWFsaWduOiB0b3A7XG4gICAgfVxuXG4gICAgLmNlbGwtY29udGVudCB7XG4gICAgICBsaW5lLWhlaWdodDogMS41O1xuICAgIH1cblxuICAgIC5wcmltYXJ5LXRleHQge1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGNvbG9yOiAjMWUyOTNiO1xuICAgICAgZm9udC1zaXplOiAwLjk1cmVtO1xuICAgIH1cblxuICAgIC5zZWNvbmRhcnktdGV4dCB7XG4gICAgICBjb2xvcjogIzY0NzQ4YjtcbiAgICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gICAgICBtYXgtd2lkdGg6IDIwMHB4O1xuICAgICAgd29yZC13cmFwOiBicmVhay13b3JkO1xuICAgIH1cblxuICAgIC5jb250YWN0LWxpbmsge1xuICAgICAgY29sb3I6ICMzYjgyZjY7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICB0cmFuc2l0aW9uOiBjb2xvciAwLjJzO1xuICAgICAgZm9udC1zaXplOiAwLjg3NXJlbTtcbiAgICB9XG5cbiAgICAuY29udGFjdC1saW5rOmhvdmVyIHtcbiAgICAgIGNvbG9yOiAjMWQ0ZWQ4O1xuICAgICAgdGV4dC1kZWNvcmF0aW9uOiB1bmRlcmxpbmU7XG4gICAgfVxuXG4gICAgLyogTGltaXQgQmFkZ2UgU3R5bGluZyAqL1xuICAgIC5saW1pdC1iYWRnZSB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDZweDtcbiAgICAgIHBhZGRpbmc6IDhweCAxNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogMjRweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxMGI5ODEgMCUsICMwNTk2NjkgMTAwJSk7XG4gICAgICBjb2xvcjogd2hpdGU7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgYm94LXNoYWRvdzogMCAycHggNHB4IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjIpO1xuICAgIH1cblxuICAgIC5uby1saW1pdC1iYWRnZSB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDZweDtcbiAgICAgIHBhZGRpbmc6IDhweCAxNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogMjRweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2MzY2ZjEgMCUsICM0ZjQ2ZTUgMTAwJSk7XG4gICAgICBjb2xvcjogd2hpdGU7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgYm94LXNoYWRvdzogMCAycHggNHB4IHJnYmEoOTksIDEwMiwgMjQxLCAwLjIpO1xuICAgIH1cblxuICAgIC5saW1pdC1pY29uLCAubm8tbGltaXQtaWNvbiB7XG4gICAgICBmb250LXNpemU6IDE2cHg7XG4gICAgICB3aWR0aDogMTZweDtcbiAgICAgIGhlaWdodDogMTZweDtcbiAgICB9XG5cbiAgICAubGltaXQtYW1vdW50IHtcbiAgICAgIGZvbnQtc2l6ZTogMXJlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XG4gICAgfVxuXG4gICAgLyogQ291bnQgQmFkZ2UgU3R5bGluZyAqL1xuICAgIC5jb3VudC1iYWRnZSB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDZweDtcbiAgICAgIHBhZGRpbmc6IDhweCAxNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogMjRweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmNTllMGIgMCUsICNkOTc3MDYgMTAwJSk7XG4gICAgICBjb2xvcjogd2hpdGU7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgYm94LXNoYWRvdzogMCAycHggNHB4IHJnYmEoMjQ1LCAxNTgsIDExLCAwLjIpO1xuICAgIH1cblxuICAgIC5jb3VudC1pY29uIHtcbiAgICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAgIHdpZHRoOiAxNnB4O1xuICAgICAgaGVpZ2h0OiAxNnB4O1xuICAgIH1cblxuICAgIC5jb3VudC1udW1iZXIge1xuICAgICAgZm9udC1zaXplOiAxcmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICB9XG5cbiAgICAvKiBBY3Rpb24gQnV0dG9ucyAqL1xuICAgIC5hY3Rpb25zLWhlYWRlciB7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICB3aWR0aDogMTIwcHg7XG4gICAgfVxuXG4gICAgLmFjdGlvbnMtY2VsbCB7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICB3aWR0aDogMTIwcHg7XG4gICAgfVxuXG4gICAgLmFjdGlvbi1idXR0b25zIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICAgIGdhcDogNHB4O1xuICAgIH1cblxuICAgIC5hY3Rpb24tYnRuIHtcbiAgICAgIHdpZHRoOiAzNnB4O1xuICAgICAgaGVpZ2h0OiAzNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogOHB4O1xuICAgICAgdHJhbnNpdGlvbjogYWxsIDAuMnM7XG4gICAgfVxuXG4gICAgLmVkaXQtYnRuIHtcbiAgICAgIGNvbG9yOiAjMDU5NjY5O1xuICAgICAgYmFja2dyb3VuZDogcmdiYSg1LCAxNTAsIDEwNSwgMC4xKTtcbiAgICB9XG5cbiAgICAuZWRpdC1idG46aG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogcmdiYSg1LCAxNTAsIDEwNSwgMC4yKTtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcbiAgICB9XG5cbiAgICAuZGVsZXRlLWJ0biB7XG4gICAgICBjb2xvcjogI2RjMjYyNjtcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjIwLCAzOCwgMzgsIDAuMSk7XG4gICAgfVxuXG4gICAgLmRlbGV0ZS1idG46aG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgyMjAsIDM4LCAzOCwgMC4yKTtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcbiAgICB9XG5cbiAgICAvKiBUYWJsZSBSb3cgU3R5bGluZyAqL1xuICAgIC50YWJsZS1oZWFkZXItcm93IHtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLW5ldXRyYWwtNTApO1xuICAgIH1cblxuICAgIC50YWJsZS1kYXRhLXJvdyB7XG4gICAgICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuMnM7XG4gICAgfVxuXG4gICAgLnRhYmxlLWRhdGEtcm93OmhvdmVyIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLW5ldXRyYWwtNTApO1xuICAgIH1cblxuICAgIC50YWJsZS1kYXRhLXJvdzpudGgtY2hpbGQoZXZlbikge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogI2ZlZmVmZTtcbiAgICB9XG5cbiAgICAvKiBGb3JtIENhcmQgKi9cbiAgICAuZm9ybS1jYXJkIHtcbiAgICAgIG1hcmdpbi10b3A6IDI0cHg7XG4gICAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICAgICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gICAgfVxuXG4gICAgLmZvcm0tcm93IHtcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgfVxuXG4gICAgLmZvcm0tcm93IG1hdC1mb3JtLWZpZWxkIHtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgIH1cblxuICAgIC5mb3JtLWFjdGlvbnMge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGdhcDogMTJweDtcbiAgICAgIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG4gICAgICBtYXJnaW4tdG9wOiAyNHB4O1xuICAgICAgcGFkZGluZy10b3A6IDIwcHg7XG4gICAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tbmV1dHJhbC0yMDApO1xuICAgIH1cblxuICAgIC8qIFJlc3BvbnNpdmUgRGVzaWduICovXG4gICAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gICAgICAuY29tcGFuaWVzLWNvbnRhaW5lciB7XG4gICAgICAgIHBhZGRpbmc6IDE2cHg7XG4gICAgICB9XG5cbiAgICAgIC5oZWFkZXIge1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICAgICAgZ2FwOiAxNnB4O1xuICAgICAgfVxuXG4gICAgICAudGFibGUtdGl0bGUge1xuICAgICAgICBmb250LXNpemU6IDEuMjVyZW07XG4gICAgICB9XG5cbiAgICAgIC50aXRsZS1pY29uIHtcbiAgICAgICAgZm9udC1zaXplOiAyNHB4O1xuICAgICAgICB3aWR0aDogMjRweDtcbiAgICAgICAgaGVpZ2h0OiAyNHB4O1xuICAgICAgfVxuXG4gICAgICAuY29sdW1uLWljb24ge1xuICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgfVxuXG4gICAgICAuc2Vjb25kYXJ5LXRleHQge1xuICAgICAgICBtYXgtd2lkdGg6IDE1MHB4O1xuICAgICAgfVxuICAgIH1cbiAgIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 4441:
/*!*************************************************************!*\
  !*** ./src/app/components/dashboard/dashboard.component.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardComponent: () => (/* binding */ DashboardComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
/* harmony import */ var _angular_material_chips__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/chips */ 2772);
/* harmony import */ var _angular_material_divider__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/divider */ 4102);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services */ 8379);
/* harmony import */ var _infrastructure_services_limit_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../infrastructure/services/limit.service */ 9347);



















function DashboardComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "mat-spinner", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Loading dashboard data...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function DashboardComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 12)(1, "mat-card", 13)(2, "div", 14)(3, "mat-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "business");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 16)(6, "div", 17)(7, "div", 18)(8, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "business");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "div", 19)(11, "h3", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12, "Companies");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "Manage organizations");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 22)(16, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 24)(19, "mat-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20, "trending_up");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22, "+12%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "div", 26)(24, "button", 27)(25, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26, "View All");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](28, "arrow_forward");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "mat-card", 28)(30, "div", 14)(31, "mat-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32, "people");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "div", 16)(34, "div", 17)(35, "div", 29)(36, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](37, "people");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](38, "div", 19)(39, "h3", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](40, "Workers");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](41, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](42, "Employee management");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](43, "div", 22)(44, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](46, "div", 24)(47, "mat-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](48, "trending_up");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](50, "+8%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](51, "div", 26)(52, "button", 27)(53, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](54, "View All");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](55, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](56, "arrow_forward");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](57, "mat-card", 30)(58, "div", 14)(59, "mat-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](60, "category");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](61, "div", 16)(62, "div", 17)(63, "div", 31)(64, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](65, "category");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](66, "div", 19)(67, "h3", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](68, "Worker Classes");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](69, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](70, "Job classifications");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](71, "div", 22)(72, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](74, "div", 32)(75, "mat-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](76, "trending_flat");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](77, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](78, "0%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](79, "div", 26)(80, "button", 27)(81, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](82, "View All");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](83, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](84, "arrow_forward");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](85, "mat-card", 33)(86, "div", 14)(87, "mat-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](88, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](89, "div", 16)(90, "div", 17)(91, "div", 34)(92, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](93, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](94, "div", 19)(95, "h3", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](96, "Billing Limits");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](97, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](98, "Financial controls");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](99, "div", 22)(100, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](101);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](102, "div", 35)(103, "mat-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](104, "trending_down");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](105, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](106, "-3%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](107, "div", 26)(108, "button", 27)(109, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](110, "View All");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](111, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](112, "arrow_forward");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.companiesCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.workersCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.workerClassesCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.limitsCount);
  }
}
function DashboardComponent_div_14_div_14_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 53)(1, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Workers with Class Limits");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.getWorkersWithClassLimits());
  }
}
function DashboardComponent_div_14_div_14_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 53)(1, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Workers with Individual Limits");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.getWorkersWithIndividualLimits());
  }
}
function DashboardComponent_div_14_div_14_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 53)(1, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Workers using Company Limits");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.getWorkersWithCompanyLimitsOnly());
  }
}
function DashboardComponent_div_14_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 47)(1, "div", 48)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "mat-chip", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, DashboardComponent_div_14_div_14_div_11_Template, 5, 1, "div", 52)(12, DashboardComponent_div_14_div_14_div_12_Template, 5, 1, "div", 52)(13, DashboardComponent_div_14_div_14_div_13_Template, 5, 1, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tier_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassMap"](tier_r2.scope.toLowerCase() + "-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](tier_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", tier_r2.scope, " Level");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("color", tier_r2.color);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Priority ", tier_r2.priority, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](tier_r2.description);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", tier_r2.scope === "Class");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", tier_r2.scope === "Worker");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", tier_r2.scope === "Company");
  }
}
function DashboardComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 36)(1, "mat-card", 37)(2, "div", 38)(3, "div", 39)(4, "mat-icon", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "analytics");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "3-Tier Billing Limit Priority System");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "button", 41)(9, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "Explore Limits");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12, "launch");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, DashboardComponent_div_14_div_14_Template, 14, 10, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](15, "mat-divider");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "div", 44)(17, "div", 45)(18, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19, "Total Billing Capacity");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](22, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "div", 45)(24, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25, "Average Company Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](28, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "div", 45)(30, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](31, "System Coverage");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](32, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.prioritySystemData);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](22, 4, ctx_r0.getTotalBillingLimit()));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](28, 6, ctx_r0.getAverageBillingLimit()));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx_r0.workersCount, " Workers");
  }
}
class DashboardComponent {
  constructor(companyService, workerService, workerClassService, limitService) {
    this.companyService = companyService;
    this.workerService = workerService;
    this.workerClassService = workerClassService;
    this.limitService = limitService;
    this.companiesCount = 0;
    this.workersCount = 0;
    this.workerClassesCount = 0;
    this.limitsCount = 0;
    this.isLoading = true;
    // Additional data for enhanced dashboard
    this.companies = [];
    this.workers = [];
    this.workerClasses = [];
    // Priority system data
    this.prioritySystemData = [{
      scope: 'Class',
      priority: 1,
      description: 'Worker Class limits take highest priority',
      icon: 'group_work',
      color: 'primary'
    }, {
      scope: 'Worker',
      priority: 2,
      description: 'Individual worker limits take medium priority',
      icon: 'person',
      color: 'accent'
    }, {
      scope: 'Company',
      priority: 3,
      description: 'Company limits serve as fallback',
      icon: 'business',
      color: 'warn'
    }];
  }
  ngOnInit() {
    this.loadStats();
  }
  loadStats() {
    this.isLoading = true;
    // Load companies
    this.companyService.getCompanies().subscribe({
      next: companies => {
        this.companies = companies;
        this.companiesCount = companies.length;
        this.checkLoadingComplete();
      },
      error: error => {
        console.error('Error loading companies:', error);
        this.checkLoadingComplete();
      }
    });
    // Load workers
    this.workerService.getWorkers().subscribe({
      next: workers => {
        this.workers = workers;
        this.workersCount = workers.length;
        this.checkLoadingComplete();
      },
      error: error => {
        console.error('Error loading workers:', error);
        this.checkLoadingComplete();
      }
    });
    // Load worker classes
    this.workerClassService.getWorkerClasses().subscribe({
      next: classes => {
        this.workerClasses = classes;
        this.workerClassesCount = classes.length;
        this.checkLoadingComplete();
      },
      error: error => {
        console.error('Error loading worker classes:', error);
        this.checkLoadingComplete();
      }
    });
    // Load limits
    this.limitService.getAllLimits().subscribe({
      next: limits => {
        this.limitsCount = limits.length;
        this.checkLoadingComplete();
      },
      error: error => {
        console.error('Error loading limits:', error);
        this.checkLoadingComplete();
      }
    });
  }
  checkLoadingComplete() {
    // Simple way to check if all calls are done - you might want to use forkJoin instead
    setTimeout(() => {
      this.isLoading = false;
    }, 500);
  }
  // Helper methods for enhanced dashboard
  getWorkersWithClassLimits() {
    return this.workers.filter(worker => worker.workerClassId && this.workerClasses.find(wc => wc.id === worker.workerClassId)?.billingLimit).length;
  }
  getWorkersWithIndividualLimits() {
    return this.workers.filter(worker => worker.billingLimit).length;
  }
  getWorkersWithCompanyLimitsOnly() {
    return this.workers.filter(worker => !worker.billingLimit && (!worker.workerClassId || !this.workerClasses.find(wc => wc.id === worker.workerClassId)?.billingLimit)).length;
  }
  getTotalBillingLimit() {
    return this.companies.reduce((sum, company) => sum + (company.billingLimit || 0), 0);
  }
  getAverageBillingLimit() {
    const total = this.getTotalBillingLimit();
    return this.companiesCount > 0 ? total / this.companiesCount : 0;
  }
  static {
    this.ɵfac = function DashboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DashboardComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_0__.CompanyService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_0__.WorkerService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_0__.WorkerClassService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_infrastructure_services_limit_service__WEBPACK_IMPORTED_MODULE_1__.LimitService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: DashboardComponent,
      selectors: [["app-dashboard"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      decls: 15,
      vars: 3,
      consts: [[1, "dashboard-container", "fade-in"], [1, "dashboard-header"], [1, "header-content"], [1, "dashboard-title"], [1, "dashboard-subtitle"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", 1, "action-button"], ["class", "loading-container", 4, "ngIf"], ["class", "stats-grid slide-up", 4, "ngIf"], ["class", "priority-section slide-up", 4, "ngIf"], [1, "loading-container"], ["diameter", "50"], [1, "stats-grid", "slide-up"], ["routerLink", "/companies", 1, "stat-card", "companies-card"], [1, "card-background"], [1, "background-icon"], [1, "card-content"], [1, "card-header"], [1, "icon-wrapper", "companies-icon"], [1, "card-info"], [1, "card-title"], [1, "card-subtitle"], [1, "stat-section"], [1, "stat-number"], [1, "stat-change", "positive"], [1, "trend-icon"], [1, "card-actions"], ["mat-button", "", 1, "view-button"], ["routerLink", "/workers", 1, "stat-card", "workers-card"], [1, "icon-wrapper", "workers-icon"], ["routerLink", "/worker-classes", 1, "stat-card", "classes-card"], [1, "icon-wrapper", "classes-icon"], [1, "stat-change", "neutral"], ["routerLink", "/limits", 1, "stat-card", "limits-card"], [1, "icon-wrapper", "limits-icon"], [1, "stat-change", "negative"], [1, "priority-section", "slide-up"], [1, "priority-card"], [1, "priority-header"], [1, "section-title"], [1, "section-icon"], ["mat-button", "", "routerLink", "/limit-resolution", 1, "explore-button"], [1, "priority-grid"], ["class", "priority-tier", 4, "ngFor", "ngForOf"], [1, "summary-stats"], [1, "summary-item"], [1, "summary-value"], [1, "priority-tier"], [1, "tier-header"], ["selected", "", 3, "color"], [1, "tier-description"], [1, "tier-stats"], ["class", "stat-item", 4, "ngIf"], [1, "stat-item"], [1, "stat-value"], [1, "stat-label"]],
      template: function DashboardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Dashboard Overview");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "p", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "Welcome back! Here's what's happening with your billing system.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "div", 5)(8, "button", 6)(9, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "add");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, " Quick Add ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, DashboardComponent_div_12_Template, 4, 0, "div", 7)(13, DashboardComponent_div_13_Template, 113, 4, "div", 8)(14, DashboardComponent_div_14_Template, 34, 8, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoading);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.CurrencyPipe, _angular_material_card__WEBPACK_IMPORTED_MODULE_4__.MatCardModule, _angular_material_card__WEBPACK_IMPORTED_MODULE_4__.MatCard, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon, _angular_material_button__WEBPACK_IMPORTED_MODULE_6__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_6__.MatButton, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_7__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_7__.MatProgressSpinner, _angular_material_chips__WEBPACK_IMPORTED_MODULE_8__.MatChipsModule, _angular_material_chips__WEBPACK_IMPORTED_MODULE_8__.MatChip, _angular_material_divider__WEBPACK_IMPORTED_MODULE_9__.MatDividerModule, _angular_material_divider__WEBPACK_IMPORTED_MODULE_9__.MatDivider, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterLink],
      styles: [".dashboard-container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0;\n}\n\n\n\n.dashboard-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  padding: 24px;\n  background: linear-gradient(135deg, var(--surface-color) 0%, var(--neutral-50) 100%);\n  border-radius: var(--border-radius-lg);\n  box-shadow: var(--card-shadow);\n}\n\n.header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0;\n  font-size: 2.25rem;\n  font-weight: 700;\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.dashboard-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 1.1rem;\n}\n\n.action-button[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  border-radius: var(--border-radius);\n  font-weight: 600;\n  text-transform: none;\n  box-shadow: var(--card-shadow);\n  transition: var(--transition);\n}\n\n.action-button[_ngcontent-%COMP%]:hover {\n  box-shadow: var(--card-shadow-hover);\n  transform: translateY(-2px);\n}\n\n\n\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 80px 20px;\n  color: #64748b;\n}\n\n.loading-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  font-size: 1.1rem;\n}\n\n\n\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 24px;\n  padding: 0 24px 24px;\n}\n\n\n\n.stat-card[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 200px;\n  cursor: pointer;\n  overflow: hidden;\n  transition: var(--transition);\n  border: 1px solid transparent;\n}\n\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px);\n  box-shadow: var(--card-shadow-hover);\n  border-color: rgba(59, 130, 246, 0.2);\n}\n\n.card-background[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -20px;\n  right: -20px;\n  opacity: 0.05;\n  z-index: 1;\n}\n\n.background-icon[_ngcontent-%COMP%] {\n  font-size: 120px;\n  width: 120px;\n  height: 120px;\n}\n\n.card-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  padding: 24px;\n}\n\n\n\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  margin-bottom: 20px;\n}\n\n.icon-wrapper[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: var(--border-radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: var(--card-shadow);\n}\n\n.companies-icon[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--primary-surface) 0%, var(--primary-light) 20%);\n  color: var(--primary-dark);\n}\n\n.workers-icon[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--accent-emerald-surface) 0%, var(--accent-emerald-light) 20%);\n  color: var(--accent-emerald-dark);\n}\n\n.classes-icon[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--accent-amber-surface) 0%, var(--accent-amber-light) 20%);\n  color: var(--accent-amber-dark);\n}\n\n.limits-icon[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--secondary-surface) 0%, var(--secondary-light) 20%);\n  color: var(--secondary-dark);\n}\n\n.card-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 1.25rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n}\n\n.card-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #64748b;\n}\n\n\n\n.stat-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 20px;\n  flex: 1;\n}\n\n.stat-number[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  font-weight: 800;\n  color: var(--primary-color);\n  line-height: 1;\n}\n\n.stat-change[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 0.875rem;\n  font-weight: 600;\n  padding: 4px 8px;\n  border-radius: 12px;\n}\n\n.stat-change.positive[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: var(--accent-emerald-dark);\n}\n\n.stat-change.negative[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: var(--accent-rose-dark);\n}\n\n.stat-change.neutral[_ngcontent-%COMP%] {\n  background: rgba(107, 114, 128, 0.1);\n  color: var(--neutral-600);\n}\n\n.trend-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n\n\n.card-actions[_ngcontent-%COMP%] {\n  margin-top: auto;\n}\n\n.view-button[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 16px;\n  color: var(--primary-color);\n  font-weight: 600;\n  border: 1px solid rgba(59, 130, 246, 0.2);\n  border-radius: var(--border-radius);\n  transition: var(--transition);\n}\n\n.view-button[_ngcontent-%COMP%]:hover {\n  background: rgba(59, 130, 246, 0.05);\n  border-color: rgba(59, 130, 246, 0.3);\n}\n\n\n\n@media (max-width: 768px) {\n  .dashboard-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 16px;\n    text-align: center;\n  }\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n    padding: 0 16px 16px;\n  }\n  .stat-number[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n  }\n}\n@media (max-width: 480px) {\n  .dashboard-header[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .card-content[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.875rem;\n  }\n  .dashboard-subtitle[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n}\n\n\n.priority-section[_ngcontent-%COMP%] {\n  padding: 24px;\n  margin-top: 32px;\n}\n\n.priority-card[_ngcontent-%COMP%] {\n  padding: 0;\n  overflow: hidden;\n}\n\n.priority-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 24px;\n  background: var(--gradient-primary);\n  color: white;\n}\n\n.section-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.section-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 600;\n}\n\n.section-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  width: 2rem;\n  height: 2rem;\n}\n\n.explore-button[_ngcontent-%COMP%] {\n  color: white;\n  border: 2px solid rgba(255, 255, 255, 0.3);\n  padding: 8px 16px;\n  border-radius: 8px;\n  transition: all 0.3s ease;\n}\n\n.explore-button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  border-color: rgba(255, 255, 255, 0.6);\n}\n\n.priority-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 24px;\n  padding: 24px;\n}\n\n.priority-tier[_ngcontent-%COMP%] {\n  border: 2px solid var(--border-color);\n  border-radius: 12px;\n  padding: 20px;\n  background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);\n  transition: var(--transition);\n}\n\n.priority-tier[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--card-shadow-hover);\n  border-color: var(--primary-color);\n}\n\n.tier-header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  margin-bottom: 16px;\n}\n\n.tier-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  width: 2.5rem;\n  height: 2.5rem;\n  margin-bottom: 8px;\n  color: var(--primary-color);\n}\n\n.tier-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  color: var(--text-primary);\n  font-weight: 600;\n}\n\n.tier-description[_ngcontent-%COMP%] {\n  text-align: center;\n  color: var(--text-secondary);\n  line-height: 1.6;\n  margin-bottom: 20px;\n}\n\n.tier-stats[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border-color);\n  padding-top: 16px;\n}\n\n.stat-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 8px;\n}\n\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: bold;\n  color: var(--primary-color);\n}\n\n.stat-label[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 0.875rem;\n}\n\n.summary-stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 24px;\n  padding: 24px;\n  background: #f8f9ff;\n}\n\n.summary-item[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n.summary-item[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0;\n  color: var(--text-primary);\n  font-weight: 500;\n  font-size: 0.875rem;\n}\n\n.summary-value[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: bold;\n  color: var(--primary-color);\n}\n\n@media (max-width: 768px) {\n  .priority-section[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .priority-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 16px;\n    text-align: center;\n  }\n  .section-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n  .priority-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    padding: 20px;\n  }\n  .summary-stats[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9kYXNoYm9hcmQvZGFzaGJvYXJkLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNFLGlCQUFBO0VBQ0EsY0FBQTtFQUNBLFVBQUE7QUFBTjs7QUFHSSxtQkFBQTtBQUNBO0VBQ0UsYUFBQTtFQUNBLDhCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxvRkFBQTtFQUNBLHNDQUFBO0VBQ0EsOEJBQUE7QUFBTjs7QUFHSTtFQUNFLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHVGQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLHFCQUFBO0FBQU47O0FBR0k7RUFDRSxTQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0FBQU47O0FBR0k7RUFDRSxrQkFBQTtFQUNBLG1DQUFBO0VBQ0EsZ0JBQUE7RUFDQSxvQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7QUFBTjs7QUFHSTtFQUNFLG9DQUFBO0VBQ0EsMkJBQUE7QUFBTjs7QUFHSSxrQkFBQTtBQUNBO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0VBQ0EsY0FBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7RUFDQSxpQkFBQTtBQUFOOztBQUdJLGVBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSwyREFBQTtFQUNBLFNBQUE7RUFDQSxvQkFBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsNkJBQUE7RUFDQSw2QkFBQTtBQUFOOztBQUdJO0VBQ0UsMkJBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0FBQU47O0FBR0k7RUFDRSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLFVBQUE7QUFBTjs7QUFHSTtFQUNFLGdCQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7QUFBTjs7QUFHSTtFQUNFLGtCQUFBO0VBQ0EsVUFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxhQUFBO0FBQU47O0FBR0ksZ0JBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxtQ0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsOEJBQUE7QUFBTjs7QUFHSTtFQUNFLHdGQUFBO0VBQ0EsMEJBQUE7QUFBTjs7QUFHSTtFQUNFLHNHQUFBO0VBQ0EsaUNBQUE7QUFBTjs7QUFHSTtFQUNFLGtHQUFBO0VBQ0EsK0JBQUE7QUFBTjs7QUFHSTtFQUNFLDRGQUFBO0VBQ0EsNEJBQUE7QUFBTjs7QUFHSTtFQUNFLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLDBCQUFBO0FBQU47O0FBR0k7RUFDRSxTQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0FBQU47O0FBR0ksaUJBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDhCQUFBO0VBQ0EsbUJBQUE7RUFDQSxPQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSwyQkFBQTtFQUNBLGNBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsbUNBQUE7RUFDQSxpQ0FBQTtBQUFOOztBQUdJO0VBQ0Usa0NBQUE7RUFDQSw4QkFBQTtBQUFOOztBQUdJO0VBQ0Usb0NBQUE7RUFDQSx5QkFBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0ksaUJBQUE7QUFDQTtFQUNFLGdCQUFBO0FBQU47O0FBR0k7RUFDRSxXQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLDJCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx5Q0FBQTtFQUNBLG1DQUFBO0VBQ0EsNkJBQUE7QUFBTjs7QUFHSTtFQUNFLG9DQUFBO0VBQ0EscUNBQUE7QUFBTjs7QUFHSSxzQkFBQTtBQUNBO0VBQ0U7SUFDRSxzQkFBQTtJQUNBLFNBQUE7SUFDQSxrQkFBQTtFQUFOO0VBR0k7SUFDRSwwQkFBQTtJQUNBLFNBQUE7SUFDQSxvQkFBQTtFQUROO0VBSUk7SUFDRSxpQkFBQTtFQUZOO0FBQ0Y7QUFLSTtFQUNFO0lBQ0UsYUFBQTtFQUhOO0VBTUk7SUFDRSxhQUFBO0VBSk47RUFPSTtJQUNFLG1CQUFBO0VBTE47RUFRSTtJQUNFLGVBQUE7RUFOTjtBQUNGO0FBU0ksNEJBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSxnQkFBQTtBQVBOOztBQVVJO0VBQ0UsVUFBQTtFQUNBLGdCQUFBO0FBUE47O0FBVUk7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxtQ0FBQTtFQUNBLFlBQUE7QUFQTjs7QUFVSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7QUFQTjs7QUFVSTtFQUNFLFNBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0FBUE47O0FBVUk7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7QUFQTjs7QUFVSTtFQUNFLFlBQUE7RUFDQSwwQ0FBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtBQVBOOztBQVVJO0VBQ0Usb0NBQUE7RUFDQSxzQ0FBQTtBQVBOOztBQVVJO0VBQ0UsYUFBQTtFQUNBLDJEQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7QUFQTjs7QUFVSTtFQUNFLHFDQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsNkRBQUE7RUFDQSw2QkFBQTtBQVBOOztBQVVJO0VBQ0UsMkJBQUE7RUFDQSxvQ0FBQTtFQUNBLGtDQUFBO0FBUE47O0FBVUk7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFQTjs7QUFVSTtFQUNFLGlCQUFBO0VBQ0EsYUFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtFQUNBLDJCQUFBO0FBUE47O0FBVUk7RUFDRSxhQUFBO0VBQ0EsMEJBQUE7RUFDQSxnQkFBQTtBQVBOOztBQVVJO0VBQ0Usa0JBQUE7RUFDQSw0QkFBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFQTjs7QUFVSTtFQUNFLHlDQUFBO0VBQ0EsaUJBQUE7QUFQTjs7QUFVSTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUFQTjs7QUFVSTtFQUNFLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSwyQkFBQTtBQVBOOztBQVVJO0VBQ0UsNEJBQUE7RUFDQSxtQkFBQTtBQVBOOztBQVVJO0VBQ0UsYUFBQTtFQUNBLDJEQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtBQVBOOztBQVVJO0VBQ0Usa0JBQUE7QUFQTjs7QUFVSTtFQUNFLGlCQUFBO0VBQ0EsMEJBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0FBUE47O0FBVUk7RUFDRSxpQkFBQTtFQUNBLGlCQUFBO0VBQ0EsMkJBQUE7QUFQTjs7QUFVSTtFQUNFO0lBQ0UsYUFBQTtFQVBOO0VBVUk7SUFDRSxzQkFBQTtJQUNBLFNBQUE7SUFDQSxrQkFBQTtFQVJOO0VBV0k7SUFDRSxrQkFBQTtFQVROO0VBWUk7SUFDRSwwQkFBQTtJQUNBLGFBQUE7RUFWTjtFQWFJO0lBQ0UsMEJBQUE7SUFDQSxTQUFBO0VBWE47QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgIC5kYXNoYm9hcmQtY29udGFpbmVyIHtcbiAgICAgIG1heC13aWR0aDogMTQwMHB4O1xuICAgICAgbWFyZ2luOiAwIGF1dG87XG4gICAgICBwYWRkaW5nOiAwO1xuICAgIH1cblxuICAgIC8qIEhlYWRlciBTZWN0aW9uICovXG4gICAgLmRhc2hib2FyZC1oZWFkZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBtYXJnaW4tYm90dG9tOiAzMnB4O1xuICAgICAgcGFkZGluZzogMjRweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHZhcigtLXN1cmZhY2UtY29sb3IpIDAlLCB2YXIoLS1uZXV0cmFsLTUwKSAxMDAlKTtcbiAgICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLWJvcmRlci1yYWRpdXMtbGcpO1xuICAgICAgYm94LXNoYWRvdzogdmFyKC0tY2FyZC1zaGFkb3cpO1xuICAgIH1cblxuICAgIC5oZWFkZXItY29udGVudCBoMSB7XG4gICAgICBtYXJnaW46IDAgMCA4cHggMDtcbiAgICAgIGZvbnQtc2l6ZTogMi4yNXJlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1wcmltYXJ5LWNvbG9yKSAwJSwgdmFyKC0tcHJpbWFyeS1saWdodCkgMTAwJSk7XG4gICAgICAtd2Via2l0LWJhY2tncm91bmQtY2xpcDogdGV4dDtcbiAgICAgIC13ZWJraXQtdGV4dC1maWxsLWNvbG9yOiB0cmFuc3BhcmVudDtcbiAgICAgIGJhY2tncm91bmQtY2xpcDogdGV4dDtcbiAgICB9XG5cbiAgICAuZGFzaGJvYXJkLXN1YnRpdGxlIHtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIGNvbG9yOiAjNjQ3NDhiO1xuICAgICAgZm9udC1zaXplOiAxLjFyZW07XG4gICAgfVxuXG4gICAgLmFjdGlvbi1idXR0b24ge1xuICAgICAgcGFkZGluZzogMTJweCAyNHB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cyk7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgdGV4dC10cmFuc2Zvcm06IG5vbmU7XG4gICAgICBib3gtc2hhZG93OiB2YXIoLS1jYXJkLXNoYWRvdyk7XG4gICAgICB0cmFuc2l0aW9uOiB2YXIoLS10cmFuc2l0aW9uKTtcbiAgICB9XG5cbiAgICAuYWN0aW9uLWJ1dHRvbjpob3ZlciB7XG4gICAgICBib3gtc2hhZG93OiB2YXIoLS1jYXJkLXNoYWRvdy1ob3Zlcik7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XG4gICAgfVxuXG4gICAgLyogTG9hZGluZyBTdGF0ZSAqL1xuICAgIC5sb2FkaW5nLWNvbnRhaW5lciB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICAgIHBhZGRpbmc6IDgwcHggMjBweDtcbiAgICAgIGNvbG9yOiAjNjQ3NDhiO1xuICAgIH1cblxuICAgIC5sb2FkaW5nLWNvbnRhaW5lciBwIHtcbiAgICAgIG1hcmdpbi10b3A6IDE2cHg7XG4gICAgICBmb250LXNpemU6IDEuMXJlbTtcbiAgICB9XG5cbiAgICAvKiBTdGF0cyBHcmlkICovXG4gICAgLnN0YXRzLWdyaWQge1xuICAgICAgZGlzcGxheTogZ3JpZDtcbiAgICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KGF1dG8tZml0LCBtaW5tYXgoMzIwcHgsIDFmcikpO1xuICAgICAgZ2FwOiAyNHB4O1xuICAgICAgcGFkZGluZzogMCAyNHB4IDI0cHg7XG4gICAgfVxuXG4gICAgLyogRW5oYW5jZWQgU3RhdCBDYXJkcyAqL1xuICAgIC5zdGF0LWNhcmQge1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgbWluLWhlaWdodDogMjAwcHg7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgdHJhbnNpdGlvbjogdmFyKC0tdHJhbnNpdGlvbik7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCB0cmFuc3BhcmVudDtcbiAgICB9XG5cbiAgICAuc3RhdC1jYXJkOmhvdmVyIHtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtOHB4KTtcbiAgICAgIGJveC1zaGFkb3c6IHZhcigtLWNhcmQtc2hhZG93LWhvdmVyKTtcbiAgICAgIGJvcmRlci1jb2xvcjogcmdiYSg1OSwgMTMwLCAyNDYsIDAuMik7XG4gICAgfVxuXG4gICAgLmNhcmQtYmFja2dyb3VuZCB7XG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICB0b3A6IC0yMHB4O1xuICAgICAgcmlnaHQ6IC0yMHB4O1xuICAgICAgb3BhY2l0eTogMC4wNTtcbiAgICAgIHotaW5kZXg6IDE7XG4gICAgfVxuXG4gICAgLmJhY2tncm91bmQtaWNvbiB7XG4gICAgICBmb250LXNpemU6IDEyMHB4O1xuICAgICAgd2lkdGg6IDEyMHB4O1xuICAgICAgaGVpZ2h0OiAxMjBweDtcbiAgICB9XG5cbiAgICAuY2FyZC1jb250ZW50IHtcbiAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgIHotaW5kZXg6IDI7XG4gICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIHBhZGRpbmc6IDI0cHg7XG4gICAgfVxuXG4gICAgLyogQ2FyZCBIZWFkZXIgKi9cbiAgICAuY2FyZC1oZWFkZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICAgICAgZ2FwOiAxNnB4O1xuICAgICAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgICB9XG5cbiAgICAuaWNvbi13cmFwcGVyIHtcbiAgICAgIHdpZHRoOiA0OHB4O1xuICAgICAgaGVpZ2h0OiA0OHB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cyk7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgYm94LXNoYWRvdzogdmFyKC0tY2FyZC1zaGFkb3cpO1xuICAgIH1cblxuICAgIC5jb21wYW5pZXMtaWNvbiB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1wcmltYXJ5LXN1cmZhY2UpIDAlLCB2YXIoLS1wcmltYXJ5LWxpZ2h0KSAyMCUpO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktZGFyayk7XG4gICAgfVxuXG4gICAgLndvcmtlcnMtaWNvbiB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1hY2NlbnQtZW1lcmFsZC1zdXJmYWNlKSAwJSwgdmFyKC0tYWNjZW50LWVtZXJhbGQtbGlnaHQpIDIwJSk7XG4gICAgICBjb2xvcjogdmFyKC0tYWNjZW50LWVtZXJhbGQtZGFyayk7XG4gICAgfVxuXG4gICAgLmNsYXNzZXMtaWNvbiB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1hY2NlbnQtYW1iZXItc3VyZmFjZSkgMCUsIHZhcigtLWFjY2VudC1hbWJlci1saWdodCkgMjAlKTtcbiAgICAgIGNvbG9yOiB2YXIoLS1hY2NlbnQtYW1iZXItZGFyayk7XG4gICAgfVxuXG4gICAgLmxpbWl0cy1pY29uIHtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHZhcigtLXNlY29uZGFyeS1zdXJmYWNlKSAwJSwgdmFyKC0tc2Vjb25kYXJ5LWxpZ2h0KSAyMCUpO1xuICAgICAgY29sb3I6IHZhcigtLXNlY29uZGFyeS1kYXJrKTtcbiAgICB9XG5cbiAgICAuY2FyZC1pbmZvIGgzIHtcbiAgICAgIG1hcmdpbjogMCAwIDRweCAwO1xuICAgICAgZm9udC1zaXplOiAxLjI1cmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGNvbG9yOiB2YXIoLS1wcmltYXJ5LWRhcmspO1xuICAgIH1cblxuICAgIC5jYXJkLXN1YnRpdGxlIHtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gICAgICBjb2xvcjogIzY0NzQ4YjtcbiAgICB9XG5cbiAgICAvKiBTdGF0IFNlY3Rpb24gKi9cbiAgICAuc3RhdC1zZWN0aW9uIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgICAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgICAgIGZsZXg6IDE7XG4gICAgfVxuXG4gICAgLnN0YXQtbnVtYmVyIHtcbiAgICAgIGZvbnQtc2l6ZTogM3JlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XG4gICAgICBsaW5lLWhlaWdodDogMTtcbiAgICB9XG5cbiAgICAuc3RhdC1jaGFuZ2Uge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDRweDtcbiAgICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgcGFkZGluZzogNHB4IDhweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gICAgfVxuXG4gICAgLnN0YXQtY2hhbmdlLnBvc2l0aXZlIHtcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjEpO1xuICAgICAgY29sb3I6IHZhcigtLWFjY2VudC1lbWVyYWxkLWRhcmspO1xuICAgIH1cblxuICAgIC5zdGF0LWNoYW5nZS5uZWdhdGl2ZSB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDIzOSwgNjgsIDY4LCAwLjEpO1xuICAgICAgY29sb3I6IHZhcigtLWFjY2VudC1yb3NlLWRhcmspO1xuICAgIH1cblxuICAgIC5zdGF0LWNoYW5nZS5uZXV0cmFsIHtcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMTA3LCAxMTQsIDEyOCwgMC4xKTtcbiAgICAgIGNvbG9yOiB2YXIoLS1uZXV0cmFsLTYwMCk7XG4gICAgfVxuXG4gICAgLnRyZW5kLWljb24ge1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgd2lkdGg6IDE2cHg7XG4gICAgICBoZWlnaHQ6IDE2cHg7XG4gICAgfVxuXG4gICAgLyogQ2FyZCBBY3Rpb25zICovXG4gICAgLmNhcmQtYWN0aW9ucyB7XG4gICAgICBtYXJnaW4tdG9wOiBhdXRvO1xuICAgIH1cblxuICAgIC52aWV3LWJ1dHRvbiB7XG4gICAgICB3aWR0aDogMTAwJTtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgICAgcGFkZGluZzogMTJweCAxNnB4O1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoNTksIDEzMCwgMjQ2LCAwLjIpO1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cyk7XG4gICAgICB0cmFuc2l0aW9uOiB2YXIoLS10cmFuc2l0aW9uKTtcbiAgICB9XG5cbiAgICAudmlldy1idXR0b246aG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogcmdiYSg1OSwgMTMwLCAyNDYsIDAuMDUpO1xuICAgICAgYm9yZGVyLWNvbG9yOiByZ2JhKDU5LCAxMzAsIDI0NiwgMC4zKTtcbiAgICB9XG5cbiAgICAvKiBSZXNwb25zaXZlIERlc2lnbiAqL1xuICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAgICAgLmRhc2hib2FyZC1oZWFkZXIge1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICBnYXA6IDE2cHg7XG4gICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIH1cblxuICAgICAgLnN0YXRzLWdyaWQge1xuICAgICAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgICAgICAgZ2FwOiAxNnB4O1xuICAgICAgICBwYWRkaW5nOiAwIDE2cHggMTZweDtcbiAgICAgIH1cblxuICAgICAgLnN0YXQtbnVtYmVyIHtcbiAgICAgICAgZm9udC1zaXplOiAyLjVyZW07XG4gICAgICB9XG4gICAgfVxuXG4gICAgQG1lZGlhIChtYXgtd2lkdGg6IDQ4MHB4KSB7XG4gICAgICAuZGFzaGJvYXJkLWhlYWRlciB7XG4gICAgICAgIHBhZGRpbmc6IDE2cHg7XG4gICAgICB9XG5cbiAgICAgIC5jYXJkLWNvbnRlbnQge1xuICAgICAgICBwYWRkaW5nOiAyMHB4O1xuICAgICAgfVxuXG4gICAgICAuaGVhZGVyLWNvbnRlbnQgaDEge1xuICAgICAgICBmb250LXNpemU6IDEuODc1cmVtO1xuICAgICAgfVxuXG4gICAgICAuZGFzaGJvYXJkLXN1YnRpdGxlIHtcbiAgICAgICAgZm9udC1zaXplOiAxcmVtO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8qIFByaW9yaXR5IFN5c3RlbSBTZWN0aW9uICovXG4gICAgLnByaW9yaXR5LXNlY3Rpb24ge1xuICAgICAgcGFkZGluZzogMjRweDtcbiAgICAgIG1hcmdpbi10b3A6IDMycHg7XG4gICAgfVxuXG4gICAgLnByaW9yaXR5LWNhcmQge1xuICAgICAgcGFkZGluZzogMDtcbiAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgfVxuXG4gICAgLnByaW9yaXR5LWhlYWRlciB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIHBhZGRpbmc6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1ncmFkaWVudC1wcmltYXJ5KTtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICB9XG5cbiAgICAuc2VjdGlvbi10aXRsZSB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIGdhcDogMTJweDtcbiAgICB9XG5cbiAgICAuc2VjdGlvbi10aXRsZSBoMiB7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBmb250LXNpemU6IDEuNXJlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgfVxuXG4gICAgLnNlY3Rpb24taWNvbiB7XG4gICAgICBmb250LXNpemU6IDJyZW07XG4gICAgICB3aWR0aDogMnJlbTtcbiAgICAgIGhlaWdodDogMnJlbTtcbiAgICB9XG5cbiAgICAuZXhwbG9yZS1idXR0b24ge1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgYm9yZGVyOiAycHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjMpO1xuICAgICAgcGFkZGluZzogOHB4IDE2cHg7XG4gICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xuICAgIH1cblxuICAgIC5leHBsb3JlLWJ1dHRvbjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XG4gICAgICBib3JkZXItY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC42KTtcbiAgICB9XG5cbiAgICAucHJpb3JpdHktZ3JpZCB7XG4gICAgICBkaXNwbGF5OiBncmlkO1xuICAgICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maXQsIG1pbm1heCgzMDBweCwgMWZyKSk7XG4gICAgICBnYXA6IDI0cHg7XG4gICAgICBwYWRkaW5nOiAyNHB4O1xuICAgIH1cblxuICAgIC5wcmlvcml0eS10aWVyIHtcbiAgICAgIGJvcmRlcjogMnB4IHNvbGlkIHZhcigtLWJvcmRlci1jb2xvcik7XG4gICAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xuICAgICAgcGFkZGluZzogMjBweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmOGY5ZmYgMCUsICNmZmZmZmYgMTAwJSk7XG4gICAgICB0cmFuc2l0aW9uOiB2YXIoLS10cmFuc2l0aW9uKTtcbiAgICB9XG5cbiAgICAucHJpb3JpdHktdGllcjpob3ZlciB7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTRweCk7XG4gICAgICBib3gtc2hhZG93OiB2YXIoLS1jYXJkLXNoYWRvdy1ob3Zlcik7XG4gICAgICBib3JkZXItY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xuICAgIH1cblxuICAgIC50aWVyLWhlYWRlciB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xuICAgIH1cblxuICAgIC50aWVyLWhlYWRlciBtYXQtaWNvbiB7XG4gICAgICBmb250LXNpemU6IDIuNXJlbTtcbiAgICAgIHdpZHRoOiAyLjVyZW07XG4gICAgICBoZWlnaHQ6IDIuNXJlbTtcbiAgICAgIG1hcmdpbi1ib3R0b206IDhweDtcbiAgICAgIGNvbG9yOiB2YXIoLS1wcmltYXJ5LWNvbG9yKTtcbiAgICB9XG5cbiAgICAudGllci1oZWFkZXIgaDMge1xuICAgICAgbWFyZ2luOiA4cHggMDtcbiAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LXByaW1hcnkpO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICB9XG5cbiAgICAudGllci1kZXNjcmlwdGlvbiB7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1zZWNvbmRhcnkpO1xuICAgICAgbGluZS1oZWlnaHQ6IDEuNjtcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgfVxuXG4gICAgLnRpZXItc3RhdHMge1xuICAgICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJvcmRlci1jb2xvcik7XG4gICAgICBwYWRkaW5nLXRvcDogMTZweDtcbiAgICB9XG5cbiAgICAuc3RhdC1pdGVtIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgbWFyZ2luLWJvdHRvbTogOHB4O1xuICAgIH1cblxuICAgIC5zdGF0LXZhbHVlIHtcbiAgICAgIGZvbnQtc2l6ZTogMS4yNXJlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xuICAgIH1cblxuICAgIC5zdGF0LWxhYmVsIHtcbiAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LXNlY29uZGFyeSk7XG4gICAgICBmb250LXNpemU6IDAuODc1cmVtO1xuICAgIH1cblxuICAgIC5zdW1tYXJ5LXN0YXRzIHtcbiAgICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpdCwgbWlubWF4KDIwMHB4LCAxZnIpKTtcbiAgICAgIGdhcDogMjRweDtcbiAgICAgIHBhZGRpbmc6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiAjZjhmOWZmO1xuICAgIH1cblxuICAgIC5zdW1tYXJ5LWl0ZW0ge1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIH1cblxuICAgIC5zdW1tYXJ5LWl0ZW0gaDQge1xuICAgICAgbWFyZ2luOiAwIDAgOHB4IDA7XG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgICBmb250LXNpemU6IDAuODc1cmVtO1xuICAgIH1cblxuICAgIC5zdW1tYXJ5LXZhbHVlIHtcbiAgICAgIGZvbnQtc2l6ZTogMS41cmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XG4gICAgfVxuXG4gICAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gICAgICAucHJpb3JpdHktc2VjdGlvbiB7XG4gICAgICAgIHBhZGRpbmc6IDE1cHg7XG4gICAgICB9XG5cbiAgICAgIC5wcmlvcml0eS1oZWFkZXIge1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICBnYXA6IDE2cHg7XG4gICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIH1cblxuICAgICAgLnNlY3Rpb24tdGl0bGUgaDIge1xuICAgICAgICBmb250LXNpemU6IDEuMjVyZW07XG4gICAgICB9XG5cbiAgICAgIC5wcmlvcml0eS1ncmlkIHtcbiAgICAgICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gICAgICAgIHBhZGRpbmc6IDIwcHg7XG4gICAgICB9XG5cbiAgICAgIC5zdW1tYXJ5LXN0YXRzIHtcbiAgICAgICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gICAgICAgIGdhcDogMTZweDtcbiAgICAgIH1cbiAgICB9XG4gICJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 403:
/*!***************************************************************************!*\
  !*** ./src/app/components/limit-resolution/limit-resolution.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LimitResolutionComponent: () => (/* binding */ LimitResolutionComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/form-field */ 4950);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/select */ 5175);
/* harmony import */ var _angular_material_chips__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/chips */ 2772);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_divider__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/divider */ 4102);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/table */ 7697);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _infrastructure_services_limit_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../infrastructure/services/limit.service */ 9347);
/* harmony import */ var _services_company_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/company.service */ 17);
/* harmony import */ var _services_worker_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/worker.service */ 3464);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/core */ 4646);



























function LimitResolutionComponent_th_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Scope");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_td_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td", 31)(1, "mat-chip", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const element_r1 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("color", ctx_r1.getScopeChipColor(element_r1.scope));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", element_r1.scope, " ");
  }
}
function LimitResolutionComponent_th_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Priority");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_td_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](element_r3.priority);
  }
}
function LimitResolutionComponent_th_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Description");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_td_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](element_r4.description);
  }
}
function LimitResolutionComponent_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "tr", 33);
  }
}
function LimitResolutionComponent_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "tr", 34);
  }
}
function LimitResolutionComponent_span_46_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Enter worker email");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_span_47_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Enter worker ID");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_span_48_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Enter company name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_span_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Enter company ID");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_mat_chip_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "mat-chip", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function LimitResolutionComponent_mat_chip_62_Template_mat_chip_click_0_listener() {
      const company_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.selectCompany(company_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const company_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate2"](" ", company_r6.name, " (", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](2, 2, company_r6.billingLimit), ") ");
  }
}
function LimitResolutionComponent_mat_chip_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "mat-chip", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function LimitResolutionComponent_mat_chip_67_Template_mat_chip_click_0_listener() {
      const worker_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r7).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.selectWorker(worker_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate2"](" ", worker_r8.name, " (", worker_r8.email, ") ");
  }
}
function LimitResolutionComponent_div_68_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 36)(1, "mat-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "refresh");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, " Searching... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_div_69_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 38)(1, "mat-icon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r1.error, " ");
  }
}
function LimitResolutionComponent_div_70_span_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " This worker's class has a billing limit, which takes highest priority in the system. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_div_70_span_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " This worker has an individual billing limit, and either has no class or the class has no limit. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_div_70_span_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " No class or individual worker limit is set, so the company limit serves as the fallback. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LimitResolutionComponent_div_70_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 40)(1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Effective Limit Result");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 41)(4, "div", 42)(5, "mat-chip", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](9, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "div", 44)(11, "p")(12, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13, "Source:");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "p")(16, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17, "Explanation:");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](18, LimitResolutionComponent_div_70_span_18_Template, 2, 0, "span", 19)(19, LimitResolutionComponent_div_70_span_19_Template, 2, 0, "span", 19)(20, LimitResolutionComponent_div_70_span_20_Template, 2, 0, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("color", ctx_r1.getScopeChipColor(ctx_r1.result.scope));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate2"](" Priority ", ctx_r1.getPriorityLevel(ctx_r1.result.scope), " - ", ctx_r1.result.scope, " Level ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](9, 8, ctx_r1.result.billingLimit), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r1.result.identifier, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.result.scope === "Class");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.result.scope === "Worker");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.result.scope === "Company");
  }
}
class LimitResolutionComponent {
  constructor(limitService, companyService, workerService) {
    this.limitService = limitService;
    this.companyService = companyService;
    this.workerService = workerService;
    this.searchType = 'worker-email';
    this.searchValue = '';
    this.result = null;
    this.error = null;
    this.loading = false;
    this.companies = [];
    this.workers = [];
    this.displayedColumns = ['scope', 'priority', 'description'];
    this.priorityData = [{
      scope: 'Class',
      priority: '1 (Highest)',
      description: 'If worker is assigned to a class and class has a billing limit, this limit takes precedence over all others'
    }, {
      scope: 'Worker',
      priority: '2 (Medium)',
      description: 'If worker has an individual billing limit and no class limit applies, this limit is used'
    }, {
      scope: 'Company',
      priority: '3 (Fallback)',
      description: 'If no class or individual worker limit is set, the company billing limit is used as fallback'
    }];
    this.loadData();
  }
  loadData() {
    this.companyService.getCompanies().subscribe(companies => {
      this.companies = companies;
    });
    this.workerService.getWorkers().subscribe(workers => {
      this.workers = workers;
    });
  }
  search() {
    if (!this.searchValue.trim()) {
      this.error = 'Please enter a search value';
      return;
    }
    this.loading = true;
    this.error = null;
    this.result = null;
    let searchObservable;
    switch (this.searchType) {
      case 'worker-id':
        const workerId = parseInt(this.searchValue);
        if (isNaN(workerId)) {
          this.error = 'Worker ID must be a number';
          this.loading = false;
          return;
        }
        searchObservable = this.limitService.getEffectiveLimitByWorkerId(workerId);
        break;
      case 'worker-email':
        searchObservable = this.limitService.getEffectiveLimitByWorkerEmail(this.searchValue);
        break;
      case 'company-id':
        const companyId = parseInt(this.searchValue);
        if (isNaN(companyId)) {
          this.error = 'Company ID must be a number';
          this.loading = false;
          return;
        }
        searchObservable = this.limitService.getLimitByCompanyId(companyId);
        break;
      case 'company-name':
        searchObservable = this.limitService.getLimitByCompanyName(this.searchValue);
        break;
      default:
        this.error = 'Invalid search type';
        this.loading = false;
        return;
    }
    searchObservable.subscribe({
      next: result => {
        this.result = result;
        this.loading = false;
      },
      error: err => {
        this.error = err.error?.detail || 'An error occurred while searching';
        this.loading = false;
      }
    });
  }
  getScopeChipColor(scope) {
    switch (scope) {
      case 'Class':
        return 'primary';
      case 'Worker':
        return 'accent';
      case 'Company':
        return 'warn';
      default:
        return '';
    }
  }
  getPriorityLevel(scope) {
    switch (scope) {
      case 'Class':
        return 1;
      case 'Worker':
        return 2;
      case 'Company':
        return 3;
      default:
        return 0;
    }
  }
  selectCompany(company) {
    this.searchType = 'company-name';
    this.searchValue = company.name;
  }
  selectWorker(worker) {
    this.searchType = 'worker-email';
    this.searchValue = worker.email;
  }
  static {
    this.ɵfac = function LimitResolutionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || LimitResolutionComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_infrastructure_services_limit_service__WEBPACK_IMPORTED_MODULE_0__.LimitService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_company_service__WEBPACK_IMPORTED_MODULE_1__.CompanyService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_worker_service__WEBPACK_IMPORTED_MODULE_2__.WorkerService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: LimitResolutionComponent,
      selectors: [["app-limit-resolution"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 71,
      vars: 15,
      consts: [[1, "limit-resolution-container"], [1, "priority-explanation"], ["mat-table", "", 1, "priority-table", 3, "dataSource"], ["matColumnDef", "scope"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "priority"], ["matColumnDef", "description"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], [1, "search-section"], [1, "search-form"], ["appearance", "outline"], [3, "valueChange", "value"], ["value", "worker-email"], ["value", "worker-id"], ["value", "company-name"], ["value", "company-id"], ["appearance", "outline", 1, "search-input"], [4, "ngIf"], ["matInput", "", 3, "ngModelChange", "keyup.enter", "ngModel"], ["matSuffix", ""], ["mat-raised-button", "", "color", "primary", 3, "click", "disabled"], [1, "quick-select"], [1, "quick-select-section"], [1, "chip-list"], ["class", "selectable-chip", 3, "click", 4, "ngFor", "ngForOf"], ["class", "loading", 4, "ngIf"], ["class", "error", 4, "ngIf"], ["class", "result", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], ["selected", "", 3, "color"], ["mat-header-row", ""], ["mat-row", ""], [1, "selectable-chip", 3, "click"], [1, "loading"], [1, "spinning"], [1, "error"], ["color", "warn"], [1, "result"], [1, "result-card"], [1, "result-header"], [1, "limit-amount"], [1, "result-details"]],
      template: function LimitResolutionComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "mat-card")(2, "mat-card-header")(3, "mat-card-title")(4, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "account_balance");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, " Billing Limit Resolution ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "mat-card-subtitle");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, " Discover effective billing limits using the 3-tier priority system ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "mat-card-content")(10, "div", 1)(11, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "3-Tier Priority System");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "The billing system uses a hierarchical approach to determine effective limits:");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "table", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](16, 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](17, LimitResolutionComponent_th_17_Template, 2, 0, "th", 4)(18, LimitResolutionComponent_td_18_Template, 3, 2, "td", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](19, 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](20, LimitResolutionComponent_th_20_Template, 2, 0, "th", 4)(21, LimitResolutionComponent_td_21_Template, 2, 1, "td", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](22, 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](23, LimitResolutionComponent_th_23_Template, 2, 0, "th", 4)(24, LimitResolutionComponent_td_24_Template, 2, 1, "td", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](25, LimitResolutionComponent_tr_25_Template, 1, 0, "tr", 8)(26, LimitResolutionComponent_tr_26_Template, 1, 0, "tr", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](27, "mat-divider");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](28, "div", 10)(29, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](30, "Search for Effective Limits");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "div", 11)(32, "mat-form-field", 12)(33, "mat-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](34, "Search Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](35, "mat-select", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("valueChange", function LimitResolutionComponent_Template_mat_select_valueChange_35_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx.searchType, $event) || (ctx.searchType = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](36, "mat-option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](37, "Worker Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](38, "mat-option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](39, "Worker ID");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](40, "mat-option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](41, "Company Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](42, "mat-option", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](43, "Company ID");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](44, "mat-form-field", 18)(45, "mat-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](46, LimitResolutionComponent_span_46_Template, 2, 0, "span", 19)(47, LimitResolutionComponent_span_47_Template, 2, 0, "span", 19)(48, LimitResolutionComponent_span_48_Template, 2, 0, "span", 19)(49, LimitResolutionComponent_span_49_Template, 2, 0, "span", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](50, "input", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function LimitResolutionComponent_Template_input_ngModelChange_50_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx.searchValue, $event) || (ctx.searchValue = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("keyup.enter", function LimitResolutionComponent_Template_input_keyup_enter_50_listener() {
            return ctx.search();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](51, "mat-icon", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](52, "search");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](53, "button", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function LimitResolutionComponent_Template_button_click_53_listener() {
            return ctx.search();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](54, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](55, "search");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](56, " Search ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](57, "div", 23)(58, "div", 24)(59, "h4");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](60, "Quick Select - Companies");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](61, "div", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](62, LimitResolutionComponent_mat_chip_62_Template, 3, 4, "mat-chip", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](63, "div", 24)(64, "h4");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](65, "Quick Select - Workers (First 10)");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](66, "div", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](67, LimitResolutionComponent_mat_chip_67_Template, 2, 2, "mat-chip", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](68, LimitResolutionComponent_div_68_Template, 4, 0, "div", 27)(69, LimitResolutionComponent_div_69_Template, 4, 1, "div", 28)(70, LimitResolutionComponent_div_70_Template, 21, 10, "div", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("dataSource", ctx.priorityData);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("matHeaderRowDef", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("matRowDefColumns", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("value", ctx.searchType);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.searchType === "worker-email");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.searchType === "worker-id");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.searchType === "company-name");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.searchType === "company-id");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx.searchValue);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.companies);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.workers.slice(0, 10));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.error);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.result);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.CurrencyPipe, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardModule, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardTitle, _angular_material_button__WEBPACK_IMPORTED_MODULE_7__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_7__.MatButton, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_8__.MatSuffix, _angular_material_input__WEBPACK_IMPORTED_MODULE_9__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_9__.MatInput, _angular_material_select__WEBPACK_IMPORTED_MODULE_10__.MatSelectModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_10__.MatSelect, _angular_material_core__WEBPACK_IMPORTED_MODULE_11__.MatOption, _angular_material_chips__WEBPACK_IMPORTED_MODULE_12__.MatChipsModule, _angular_material_chips__WEBPACK_IMPORTED_MODULE_12__.MatChip, _angular_material_icon__WEBPACK_IMPORTED_MODULE_13__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_13__.MatIcon, _angular_material_divider__WEBPACK_IMPORTED_MODULE_14__.MatDividerModule, _angular_material_divider__WEBPACK_IMPORTED_MODULE_14__.MatDivider, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatTableModule, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatTable, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatHeaderCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatHeaderRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatColumnDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatHeaderCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatHeaderRow, _angular_material_table__WEBPACK_IMPORTED_MODULE_15__.MatRow],
      styles: [".limit-resolution-container[_ngcontent-%COMP%] {\n  padding: 20px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n\n.priority-explanation[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n}\n.priority-explanation[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n  margin-bottom: 15px;\n}\n.priority-explanation[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n  color: var(--text-secondary);\n  line-height: 1.6;\n}\n\n.priority-table[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 20px;\n}\n.priority-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: var(--gradient-primary);\n  color: white;\n  font-weight: 600;\n}\n.priority-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 15px 8px;\n}\n.priority-table[_ngcontent-%COMP%]   mat-chip[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n\n.search-section[_ngcontent-%COMP%] {\n  margin: 30px 0;\n}\n.search-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n  margin-bottom: 20px;\n}\n\n.search-form[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 15px;\n  align-items: end;\n  margin-bottom: 30px;\n  flex-wrap: wrap;\n}\n.search-form[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  min-width: 200px;\n}\n.search-form[_ngcontent-%COMP%]   mat-form-field.search-input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 300px;\n}\n.search-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  height: 56px;\n  padding: 0 30px;\n}\n\n.quick-select[_ngcontent-%COMP%] {\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n  padding: 20px;\n  background: var(--surface-color);\n}\n\n.quick-select-section[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.quick-select-section[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.quick-select-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: var(--text-primary);\n  margin-bottom: 15px;\n  font-weight: 500;\n}\n\n.chip-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.selectable-chip[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.selectable-chip[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);\n}\n\n.loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 20px;\n  color: var(--primary-color);\n  justify-content: center;\n}\n.loading[_ngcontent-%COMP%]   mat-icon.spinning[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n\n.error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 15px;\n  background: #ffebee;\n  border: 1px solid #e57373;\n  border-radius: 4px;\n  color: #c62828;\n  margin: 20px 0;\n}\n\n.result[_ngcontent-%COMP%] {\n  margin-top: 30px;\n}\n.result[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n  margin-bottom: 20px;\n}\n\n.result-card[_ngcontent-%COMP%] {\n  border: 2px solid var(--primary-color);\n  border-radius: 12px;\n  padding: 20px;\n  background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);\n}\n\n.result-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n  flex-wrap: wrap;\n  gap: 15px;\n}\n.result-header[_ngcontent-%COMP%]   mat-chip[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.limit-amount[_ngcontent-%COMP%] {\n  font-size: 2em;\n  font-weight: bold;\n  color: var(--primary-color);\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n\n.result-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 10px 0;\n  line-height: 1.6;\n}\n.result-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-primary);\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 768px) {\n  .limit-resolution-container[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .search-form[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .search-form[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n    min-width: unset;\n  }\n  .search-form[_ngcontent-%COMP%]   mat-form-field.search-input[_ngcontent-%COMP%] {\n    min-width: unset;\n  }\n  .search-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    height: 48px;\n  }\n  .result-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .result-header[_ngcontent-%COMP%]   .limit-amount[_ngcontent-%COMP%] {\n    font-size: 1.5em;\n  }\n  .quick-select[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9saW1pdC1yZXNvbHV0aW9uL2xpbWl0LXJlc29sdXRpb24uY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxhQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0FBQ0Y7O0FBRUE7RUFDRSxtQkFBQTtBQUNGO0FBQ0U7RUFDRSwyQkFBQTtFQUNBLG1CQUFBO0FBQ0o7QUFFRTtFQUNFLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSxnQkFBQTtBQUFKOztBQUlBO0VBQ0UsV0FBQTtFQUNBLG1CQUFBO0FBREY7QUFHRTtFQUNFLG1DQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0FBREo7QUFJRTtFQUNFLGlCQUFBO0FBRko7QUFLRTtFQUNFLGdCQUFBO0FBSEo7O0FBT0E7RUFDRSxjQUFBO0FBSkY7QUFNRTtFQUNFLDJCQUFBO0VBQ0EsbUJBQUE7QUFKSjs7QUFRQTtFQUNFLGFBQUE7RUFDQSxTQUFBO0VBQ0EsZ0JBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFMRjtBQU9FO0VBQ0UsZ0JBQUE7QUFMSjtBQU9JO0VBQ0UsT0FBQTtFQUNBLGdCQUFBO0FBTE47QUFTRTtFQUNFLFlBQUE7RUFDQSxlQUFBO0FBUEo7O0FBV0E7RUFDRSxxQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLGdDQUFBO0FBUkY7O0FBV0E7RUFDRSxtQkFBQTtBQVJGO0FBVUU7RUFDRSxnQkFBQTtBQVJKO0FBV0U7RUFDRSwwQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7QUFUSjs7QUFhQTtFQUNFLGFBQUE7RUFDQSxlQUFBO0VBQ0EsUUFBQTtBQVZGOztBQWFBO0VBQ0UsZUFBQTtFQUNBLHlCQUFBO0FBVkY7QUFZRTtFQUNFLDJCQUFBO0VBQ0EseUNBQUE7QUFWSjs7QUFjQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxhQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtBQVhGO0FBYUU7RUFDRSxrQ0FBQTtBQVhKOztBQWVBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxjQUFBO0VBQ0EsY0FBQTtBQVpGOztBQWVBO0VBQ0UsZ0JBQUE7QUFaRjtBQWNFO0VBQ0UsMkJBQUE7RUFDQSxtQkFBQTtBQVpKOztBQWdCQTtFQUNFLHNDQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsNkRBQUE7QUFiRjs7QUFnQkE7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLFNBQUE7QUFiRjtBQWVFO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0FBYko7O0FBaUJBO0VBQ0UsY0FBQTtFQUNBLGlCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5Q0FBQTtBQWRGOztBQWtCRTtFQUNFLGNBQUE7RUFDQSxnQkFBQTtBQWZKO0FBaUJJO0VBQ0UsMEJBQUE7QUFmTjs7QUFvQkE7RUFDRTtJQUFPLHVCQUFBO0VBaEJQO0VBaUJBO0lBQUsseUJBQUE7RUFkTDtBQUNGO0FBZ0JBO0VBQ0U7SUFDRSxhQUFBO0VBZEY7RUFpQkE7SUFDRSxzQkFBQTtJQUNBLG9CQUFBO0VBZkY7RUFpQkU7SUFDRSxnQkFBQTtFQWZKO0VBaUJJO0lBQ0UsZ0JBQUE7RUFmTjtFQW1CRTtJQUNFLFlBQUE7RUFqQko7RUFxQkE7SUFDRSxzQkFBQTtJQUNBLHVCQUFBO0VBbkJGO0VBcUJFO0lBQ0UsZ0JBQUE7RUFuQko7RUF1QkE7SUFDRSxhQUFBO0VBckJGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyIubGltaXQtcmVzb2x1dGlvbi1jb250YWluZXIge1xyXG4gIHBhZGRpbmc6IDIwcHg7XHJcbiAgbWF4LXdpZHRoOiAxMjAwcHg7XHJcbiAgbWFyZ2luOiAwIGF1dG87XHJcbn1cclxuXHJcbi5wcmlvcml0eS1leHBsYW5hdGlvbiB7XHJcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcclxuICBcclxuICBoMyB7XHJcbiAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNXB4O1xyXG4gIH1cclxuICBcclxuICBwIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1zZWNvbmRhcnkpO1xyXG4gICAgbGluZS1oZWlnaHQ6IDEuNjtcclxuICB9XHJcbn1cclxuXHJcbi5wcmlvcml0eS10YWJsZSB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICBcclxuICB0aCB7XHJcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1ncmFkaWVudC1wcmltYXJ5KTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgfVxyXG4gIFxyXG4gIHRkIHtcclxuICAgIHBhZGRpbmc6IDE1cHggOHB4O1xyXG4gIH1cclxuICBcclxuICBtYXQtY2hpcCB7XHJcbiAgICBmb250LXdlaWdodDogNTAwO1xyXG4gIH1cclxufVxyXG5cclxuLnNlYXJjaC1zZWN0aW9uIHtcclxuICBtYXJnaW46IDMwcHggMDtcclxuICBcclxuICBoMyB7XHJcbiAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gIH1cclxufVxyXG5cclxuLnNlYXJjaC1mb3JtIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGdhcDogMTVweDtcclxuICBhbGlnbi1pdGVtczogZW5kO1xyXG4gIG1hcmdpbi1ib3R0b206IDMwcHg7XHJcbiAgZmxleC13cmFwOiB3cmFwO1xyXG4gIFxyXG4gIG1hdC1mb3JtLWZpZWxkIHtcclxuICAgIG1pbi13aWR0aDogMjAwcHg7XHJcbiAgICBcclxuICAgICYuc2VhcmNoLWlucHV0IHtcclxuICAgICAgZmxleDogMTtcclxuICAgICAgbWluLXdpZHRoOiAzMDBweDtcclxuICAgIH1cclxuICB9XHJcbiAgXHJcbiAgYnV0dG9uIHtcclxuICAgIGhlaWdodDogNTZweDtcclxuICAgIHBhZGRpbmc6IDAgMzBweDtcclxuICB9XHJcbn1cclxuXHJcbi5xdWljay1zZWxlY3Qge1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlci1jb2xvcik7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIHBhZGRpbmc6IDIwcHg7XHJcbiAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1jb2xvcik7XHJcbn1cclxuXHJcbi5xdWljay1zZWxlY3Qtc2VjdGlvbiB7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICBcclxuICAmOmxhc3QtY2hpbGQge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMDtcclxuICB9XHJcbiAgXHJcbiAgaDQge1xyXG4gICAgY29sb3I6IHZhcigtLXRleHQtcHJpbWFyeSk7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNXB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICB9XHJcbn1cclxuXHJcbi5jaGlwLWxpc3Qge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC13cmFwOiB3cmFwO1xyXG4gIGdhcDogOHB4O1xyXG59XHJcblxyXG4uc2VsZWN0YWJsZS1jaGlwIHtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuMnMgZWFzZTtcclxuICBcclxuICAmOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICAgIGJveC1zaGFkb3c6IDAgNHB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMTUpO1xyXG4gIH1cclxufVxyXG5cclxuLmxvYWRpbmcge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDEwcHg7XHJcbiAgcGFkZGluZzogMjBweDtcclxuICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgXHJcbiAgbWF0LWljb24uc3Bpbm5pbmcge1xyXG4gICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTtcclxuICB9XHJcbn1cclxuXHJcbi5lcnJvciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTBweDtcclxuICBwYWRkaW5nOiAxNXB4O1xyXG4gIGJhY2tncm91bmQ6ICNmZmViZWU7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgI2U1NzM3MztcclxuICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgY29sb3I6ICNjNjI4Mjg7XHJcbiAgbWFyZ2luOiAyMHB4IDA7XHJcbn1cclxuXHJcbi5yZXN1bHQge1xyXG4gIG1hcmdpbi10b3A6IDMwcHg7XHJcbiAgXHJcbiAgaDMge1xyXG4gICAgY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICB9XHJcbn1cclxuXHJcbi5yZXN1bHQtY2FyZCB7XHJcbiAgYm9yZGVyOiAycHggc29saWQgdmFyKC0tcHJpbWFyeS1jb2xvcik7XHJcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcclxuICBwYWRkaW5nOiAyMHB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmOGY5ZmYgMCUsICNmZmZmZmYgMTAwJSk7XHJcbn1cclxuXHJcbi5yZXN1bHQtaGVhZGVyIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgZmxleC13cmFwOiB3cmFwO1xyXG4gIGdhcDogMTVweDtcclxuICBcclxuICBtYXQtY2hpcCB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gIH1cclxufVxyXG5cclxuLmxpbWl0LWFtb3VudCB7XHJcbiAgZm9udC1zaXplOiAyZW07XHJcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xyXG4gIHRleHQtc2hhZG93OiAwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xyXG59XHJcblxyXG4ucmVzdWx0LWRldGFpbHMge1xyXG4gIHAge1xyXG4gICAgbWFyZ2luOiAxMHB4IDA7XHJcbiAgICBsaW5lLWhlaWdodDogMS42O1xyXG4gICAgXHJcbiAgICBzdHJvbmcge1xyXG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1wcmltYXJ5KTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgc3BpbiB7XHJcbiAgZnJvbSB7IHRyYW5zZm9ybTogcm90YXRlKDBkZWcpOyB9XHJcbiAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gIC5saW1pdC1yZXNvbHV0aW9uLWNvbnRhaW5lciB7XHJcbiAgICBwYWRkaW5nOiAxNXB4O1xyXG4gIH1cclxuICBcclxuICAuc2VhcmNoLWZvcm0ge1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xyXG4gICAgXHJcbiAgICBtYXQtZm9ybS1maWVsZCB7XHJcbiAgICAgIG1pbi13aWR0aDogdW5zZXQ7XHJcbiAgICAgIFxyXG4gICAgICAmLnNlYXJjaC1pbnB1dCB7XHJcbiAgICAgICAgbWluLXdpZHRoOiB1bnNldDtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgXHJcbiAgICBidXR0b24ge1xyXG4gICAgICBoZWlnaHQ6IDQ4cHg7XHJcbiAgICB9XHJcbiAgfVxyXG4gIFxyXG4gIC5yZXN1bHQtaGVhZGVyIHtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICAgIFxyXG4gICAgLmxpbWl0LWFtb3VudCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMS41ZW07XHJcbiAgICB9XHJcbiAgfVxyXG4gIFxyXG4gIC5xdWljay1zZWxlY3Qge1xyXG4gICAgcGFkZGluZzogMTVweDtcclxuICB9XHJcbn0iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ }),

/***/ 205:
/*!*****************************************************!*\
  !*** ./src/app/components/login/login.component.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginComponent: () => (/* binding */ LoginComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/form-field */ 4950);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services/auth.service */ 4796);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);




















function LoginComponent_mat_error_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " Username is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function LoginComponent_mat_error_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " Password is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function LoginComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "mat-spinner", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Signing in...");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
function LoginComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 38)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Sign In");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "arrow_forward");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
class LoginComponent {
  constructor(fb, authService, router, snackBar) {
    this.fb = fb;
    this.authService = authService;
    this.router = router;
    this.snackBar = snackBar;
    this.isLoading = false;
    this.hidePassword = true;
    this.loginForm = this.fb.group({
      username: ['admin', _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required],
      password: ['admin', _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required]
    });
  }
  ngOnInit() {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }
  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const credentials = this.loginForm.value;
      this.authService.login(credentials).subscribe({
        next: response => {
          this.isLoading = false;
          this.snackBar.open('Login successful!', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/dashboard']);
        },
        error: error => {
          this.isLoading = false;
          console.error('Login error details:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.error);
          let errorMessage = 'Login failed. Please check your credentials.';
          if (error.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the API is running on https://localhost:7230';
          } else if (error.status === 401) {
            errorMessage = 'Invalid username or password.';
          } else if (error.status === 404) {
            errorMessage = 'Login endpoint not found. Please check the API configuration.';
          } else if (error.error?.message) {
            errorMessage = error.error.message;
          }
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
  static {
    this.ɵfac = function LoginComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || LoginComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_4__.MatSnackBar));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: LoginComponent,
      selectors: [["app-login"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
      decls: 61,
      vars: 8,
      consts: [[1, "login-container"], [1, "login-background"], [1, "background-shapes"], [1, "shape", "shape-1"], [1, "shape", "shape-2"], [1, "shape", "shape-3"], [1, "login-content"], [1, "brand-section"], [1, "brand-logo"], [1, "logo-icon"], [1, "brand-title"], [1, "brand-subtitle"], [1, "login-card", "scale-in"], [1, "card-header"], [1, "login-title"], [1, "login-subtitle"], [1, "card-content"], [1, "login-form", 3, "ngSubmit", "formGroup"], [1, "form-field"], ["appearance", "outline", 1, "modern-field"], ["matInput", "", "formControlName", "username", "required", ""], ["matSuffix", ""], [4, "ngIf"], ["matInput", "", "formControlName", "password", "required", "", 3, "type"], ["mat-icon-button", "", "matSuffix", "", "type", "button", 3, "click"], [1, "login-actions"], ["mat-raised-button", "", "color", "primary", "type", "submit", 1, "login-button", 3, "disabled"], ["class", "loading-content", 4, "ngIf"], ["class", "button-content", 4, "ngIf"], [1, "divider"], [1, "demo-credentials"], [1, "demo-card"], [1, "demo-icon"], [1, "demo-info"], [1, "demo-title"], [1, "demo-details"], [1, "loading-content"], ["diameter", "20"], [1, "button-content"]],
      template: function LoginComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "div", 3)(4, "div", 4)(5, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 6)(7, "div", 7)(8, "div", 8)(9, "mat-icon", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "account_balance");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "h1", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Billing System");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "p", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Streamline your billing operations with ease");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "mat-card", 12)(16, "mat-card-header", 13)(17, "mat-card-title", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](18, "Welcome Back");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "mat-card-subtitle", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, "Sign in to your account");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "mat-card-content", 16)(22, "form", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngSubmit", function LoginComponent_Template_form_ngSubmit_22_listener() {
            return ctx.onSubmit();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "div", 18)(24, "mat-form-field", 19)(25, "mat-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](26, "Username");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](27, "input", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "mat-icon", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](29, "person");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](30, LoginComponent_mat_error_30_Template, 2, 0, "mat-error", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "div", 18)(32, "mat-form-field", 19)(33, "mat-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](34, "Password");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](35, "input", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](36, "button", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function LoginComponent_Template_button_click_36_listener() {
            return ctx.hidePassword = !ctx.hidePassword;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](37, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](38);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](39, LoginComponent_mat_error_39_Template, 2, 0, "mat-error", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](40, "div", 25)(41, "button", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](42, LoginComponent_div_42_Template, 4, 0, "div", 27)(43, LoginComponent_div_43_Template, 5, 0, "div", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](44, "div", 29)(45, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](46, "or use demo credentials");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](47, "div", 30)(48, "div", 31)(49, "mat-icon", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](50, "info");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](51, "div", 33)(52, "p", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](53, "Demo Account");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](54, "p", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](55, "Username: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](56, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](57, "admin");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](58, " | Password: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](59, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](60, "admin");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()()()()()();
        }
        if (rf & 2) {
          let tmp_1_0;
          let tmp_4_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](22);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formGroup", ctx.loginForm);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", (tmp_1_0 = ctx.loginForm.get("username")) == null ? null : tmp_1_0.hasError("required"));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("type", ctx.hidePassword ? "password" : "text");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.hidePassword ? "visibility_off" : "visibility");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", (tmp_4_0 = ctx.loginForm.get("password")) == null ? null : tmp_4_0.hasError("required"));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx.loginForm.invalid || ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx.isLoading);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlName, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardModule, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardTitle, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatError, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatSuffix, _angular_material_input__WEBPACK_IMPORTED_MODULE_8__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_8__.MatInput, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatIconButton, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_10__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_10__.MatProgressSpinner, _angular_material_icon__WEBPACK_IMPORTED_MODULE_11__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_11__.MatIcon],
      styles: [".login-container[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n}\n\n\n\n.login-background[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);\n  z-index: -1;\n}\n\n.background-shapes[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n}\n\n.shape[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.1);\n  animation: _ngcontent-%COMP%_float 6s ease-in-out infinite;\n}\n\n.shape-1[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  top: 10%;\n  left: 10%;\n  animation-delay: 0s;\n}\n\n.shape-2[_ngcontent-%COMP%] {\n  width: 150px;\n  height: 150px;\n  top: 60%;\n  right: 20%;\n  animation-delay: 2s;\n}\n\n.shape-3[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  bottom: 20%;\n  left: 30%;\n  animation-delay: 4s;\n}\n\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-20px);\n  }\n}\n\n\n.login-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 60px;\n  max-width: 1200px;\n  width: 100%;\n  padding: 40px;\n  z-index: 1;\n}\n\n\n\n.brand-section[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: center;\n  color: white;\n}\n\n.brand-logo[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n\n.logo-icon[_ngcontent-%COMP%] {\n  font-size: 80px;\n  width: 80px;\n  height: 80px;\n  color: white;\n  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));\n}\n\n.brand-title[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  font-weight: 700;\n  margin: 0 0 16px 0;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);\n  letter-spacing: -1px;\n}\n\n.brand-subtitle[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  opacity: 0.9;\n  margin: 0;\n  font-weight: 300;\n}\n\n\n\n.login-card[_ngcontent-%COMP%] {\n  flex: 0 0 400px;\n  max-width: 400px;\n  padding: 0;\n  border-radius: 20px !important;\n  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;\n  backdrop-filter: blur(10px);\n  background: rgba(255, 255, 255, 0.95) !important;\n}\n\n.card-header[_ngcontent-%COMP%] {\n  padding: 32px 32px 16px;\n  text-align: center;\n}\n\n.login-title[_ngcontent-%COMP%] {\n  font-size: 1.75rem !important;\n  font-weight: 600 !important;\n  color: var(--primary-dark) !important;\n  margin: 0 !important;\n}\n\n.login-subtitle[_ngcontent-%COMP%] {\n  color: #64748b !important;\n  font-size: 0.95rem !important;\n  margin-top: 8px !important;\n}\n\n.card-content[_ngcontent-%COMP%] {\n  padding: 16px 32px 32px;\n}\n\n\n\n.login-form[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n\n.form-field[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.modern-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.modern-field[_ngcontent-%COMP%]   .mat-mdc-form-field-wrapper[_ngcontent-%COMP%] {\n  border-radius: 12px;\n}\n\n\n\n.login-button[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 48px;\n  border-radius: 12px !important;\n  font-size: 1rem !important;\n  font-weight: 600 !important;\n  text-transform: none !important;\n  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4) !important;\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%) !important;\n}\n\n.login-button[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.5) !important;\n  transform: translateY(-1px);\n}\n\n.login-button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  transform: none;\n}\n\n.loading-content[_ngcontent-%COMP%], .button-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n}\n\n\n\n.divider[_ngcontent-%COMP%] {\n  position: relative;\n  text-align: center;\n  margin: 24px 0;\n  color: #64748b;\n  font-size: 0.875rem;\n}\n\n.divider[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 50%;\n  left: 0;\n  right: 0;\n  height: 1px;\n  background: #e2e8f0;\n  z-index: -1;\n}\n\n.divider[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: white;\n  padding: 0 16px;\n}\n\n\n\n.demo-credentials[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n\n.demo-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);\n  border: 1px solid #0ea5e9;\n  border-radius: 12px;\n  transition: var(--transition);\n}\n\n.demo-card[_ngcontent-%COMP%]:hover {\n  background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);\n  transform: scale(1.02);\n}\n\n.demo-icon[_ngcontent-%COMP%] {\n  color: #0ea5e9;\n  font-size: 20px;\n}\n\n.demo-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.demo-title[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-weight: 600;\n  color: #0c4a6e;\n  font-size: 0.875rem;\n}\n\n.demo-details[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.8rem;\n  color: #075985;\n}\n\n\n\n@media (max-width: 1024px) {\n  .login-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 40px;\n    padding: 24px;\n  }\n  .brand-section[_ngcontent-%COMP%] {\n    flex: none;\n  }\n  .brand-title[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n  }\n  .login-card[_ngcontent-%COMP%] {\n    flex: none;\n    width: 100%;\n    max-width: 400px;\n  }\n}\n@media (max-width: 768px) {\n  .login-content[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .brand-title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n  .brand-subtitle[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n  .logo-icon[_ngcontent-%COMP%] {\n    font-size: 60px;\n    width: 60px;\n    height: 60px;\n  }\n  .login-card[_ngcontent-%COMP%] {\n    max-width: 100%;\n  }\n  .card-header[_ngcontent-%COMP%] {\n    padding: 24px 24px 12px;\n  }\n  .card-content[_ngcontent-%COMP%] {\n    padding: 12px 24px 24px;\n  }\n}\n@media (max-width: 480px) {\n  .shape[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .brand-section[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .login-content[_ngcontent-%COMP%] {\n    gap: 20px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9sb2dpbi9sb2dpbi5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDRSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSwwRUFBQTtFQUNBLFdBQUE7QUFBTjs7QUFHSTtFQUNFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJO0VBQ0Usa0JBQUE7RUFDQSxrQkFBQTtFQUNBLG9DQUFBO0VBQ0Esd0NBQUE7QUFBTjs7QUFHSTtFQUNFLFlBQUE7RUFDQSxhQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSxRQUFBO0VBQ0EsVUFBQTtFQUNBLG1CQUFBO0FBQU47O0FBR0k7RUFDRSxZQUFBO0VBQ0EsYUFBQTtFQUNBLFdBQUE7RUFDQSxTQUFBO0VBQ0EsbUJBQUE7QUFBTjs7QUFHSTtFQUNFO0lBQVcsMEJBQUE7RUFDZjtFQUFJO0lBQU0sNEJBQUE7RUFHVjtBQUNGO0FBREksa0JBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxpQkFBQTtFQUNBLFdBQUE7RUFDQSxhQUFBO0VBQ0EsVUFBQTtBQUdOOztBQUFJLGtCQUFBO0FBQ0E7RUFDRSxPQUFBO0VBQ0Esa0JBQUE7RUFDQSxZQUFBO0FBR047O0FBQUk7RUFDRSxtQkFBQTtBQUdOOztBQUFJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGlEQUFBO0FBR047O0FBQUk7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLHlDQUFBO0VBQ0Esb0JBQUE7QUFHTjs7QUFBSTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtBQUdOOztBQUFJLGVBQUE7QUFDQTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLFVBQUE7RUFDQSw4QkFBQTtFQUNBLHNEQUFBO0VBQ0EsMkJBQUE7RUFDQSxnREFBQTtBQUdOOztBQUFJO0VBQ0UsdUJBQUE7RUFDQSxrQkFBQTtBQUdOOztBQUFJO0VBQ0UsNkJBQUE7RUFDQSwyQkFBQTtFQUNBLHFDQUFBO0VBQ0Esb0JBQUE7QUFHTjs7QUFBSTtFQUNFLHlCQUFBO0VBQ0EsNkJBQUE7RUFDQSwwQkFBQTtBQUdOOztBQUFJO0VBQ0UsdUJBQUE7QUFHTjs7QUFBSSxpQkFBQTtBQUNBO0VBQ0UsbUJBQUE7QUFHTjs7QUFBSTtFQUNFLG1CQUFBO0FBR047O0FBQUk7RUFDRSxXQUFBO0FBR047O0FBQUk7RUFDRSxtQkFBQTtBQUdOOztBQUFJLGlCQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLDhCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLCtCQUFBO0VBQ0EseURBQUE7RUFDQSxrR0FBQTtBQUdOOztBQUFJO0VBQ0UseURBQUE7RUFDQSwyQkFBQTtBQUdOOztBQUFJO0VBQ0UsWUFBQTtFQUNBLGVBQUE7QUFHTjs7QUFBSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsUUFBQTtBQUdOOztBQUFJLFlBQUE7QUFDQTtFQUNFLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxjQUFBO0VBQ0EsY0FBQTtFQUNBLG1CQUFBO0FBR047O0FBQUk7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxRQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSxXQUFBO0FBR047O0FBQUk7RUFDRSxpQkFBQTtFQUNBLGVBQUE7QUFHTjs7QUFBSSxxQkFBQTtBQUNBO0VBQ0UsZ0JBQUE7QUFHTjs7QUFBSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxhQUFBO0VBQ0EsNkRBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkJBQUE7QUFHTjs7QUFBSTtFQUNFLDZEQUFBO0VBQ0Esc0JBQUE7QUFHTjs7QUFBSTtFQUNFLGNBQUE7RUFDQSxlQUFBO0FBR047O0FBQUk7RUFDRSxPQUFBO0FBR047O0FBQUk7RUFDRSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLG1CQUFBO0FBR047O0FBQUk7RUFDRSxTQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0FBR047O0FBQUksc0JBQUE7QUFDQTtFQUNFO0lBQ0Usc0JBQUE7SUFDQSxTQUFBO0lBQ0EsYUFBQTtFQUdOO0VBQUk7SUFDRSxVQUFBO0VBRU47RUFDSTtJQUNFLGlCQUFBO0VBQ047RUFFSTtJQUNFLFVBQUE7SUFDQSxXQUFBO0lBQ0EsZ0JBQUE7RUFBTjtBQUNGO0FBR0k7RUFDRTtJQUNFLGFBQUE7RUFETjtFQUlJO0lBQ0UsZUFBQTtFQUZOO0VBS0k7SUFDRSxpQkFBQTtFQUhOO0VBTUk7SUFDRSxlQUFBO0lBQ0EsV0FBQTtJQUNBLFlBQUE7RUFKTjtFQU9JO0lBQ0UsZUFBQTtFQUxOO0VBUUk7SUFDRSx1QkFBQTtFQU5OO0VBU0k7SUFDRSx1QkFBQTtFQVBOO0FBQ0Y7QUFVSTtFQUNFO0lBQ0UsYUFBQTtFQVJOO0VBV0k7SUFDRSxtQkFBQTtFQVROO0VBWUk7SUFDRSxTQUFBO0VBVk47QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgIC5sb2dpbi1jb250YWluZXIge1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgbWluLWhlaWdodDogMTAwdmg7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICB9XG5cbiAgICAvKiBBbmltYXRlZCBCYWNrZ3JvdW5kICovXG4gICAgLmxvZ2luLWJhY2tncm91bmQge1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgdG9wOiAwO1xuICAgICAgbGVmdDogMDtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzY2N2VlYSAwJSwgIzc2NGJhMiA1MCUsICNmMDkzZmIgMTAwJSk7XG4gICAgICB6LWluZGV4OiAtMTtcbiAgICB9XG5cbiAgICAuYmFja2dyb3VuZC1zaGFwZXMge1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIH1cblxuICAgIC5zaGFwZSB7XG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XG4gICAgICBhbmltYXRpb246IGZsb2F0IDZzIGVhc2UtaW4tb3V0IGluZmluaXRlO1xuICAgIH1cblxuICAgIC5zaGFwZS0xIHtcbiAgICAgIHdpZHRoOiAyMDBweDtcbiAgICAgIGhlaWdodDogMjAwcHg7XG4gICAgICB0b3A6IDEwJTtcbiAgICAgIGxlZnQ6IDEwJTtcbiAgICAgIGFuaW1hdGlvbi1kZWxheTogMHM7XG4gICAgfVxuXG4gICAgLnNoYXBlLTIge1xuICAgICAgd2lkdGg6IDE1MHB4O1xuICAgICAgaGVpZ2h0OiAxNTBweDtcbiAgICAgIHRvcDogNjAlO1xuICAgICAgcmlnaHQ6IDIwJTtcbiAgICAgIGFuaW1hdGlvbi1kZWxheTogMnM7XG4gICAgfVxuXG4gICAgLnNoYXBlLTMge1xuICAgICAgd2lkdGg6IDEwMHB4O1xuICAgICAgaGVpZ2h0OiAxMDBweDtcbiAgICAgIGJvdHRvbTogMjAlO1xuICAgICAgbGVmdDogMzAlO1xuICAgICAgYW5pbWF0aW9uLWRlbGF5OiA0cztcbiAgICB9XG5cbiAgICBAa2V5ZnJhbWVzIGZsb2F0IHtcbiAgICAgIDAlLCAxMDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDBweCk7IH1cbiAgICAgIDUwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMjBweCk7IH1cbiAgICB9XG5cbiAgICAvKiBMb2dpbiBDb250ZW50ICovXG4gICAgLmxvZ2luLWNvbnRlbnQge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDYwcHg7XG4gICAgICBtYXgtd2lkdGg6IDEyMDBweDtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgcGFkZGluZzogNDBweDtcbiAgICAgIHotaW5kZXg6IDE7XG4gICAgfVxuXG4gICAgLyogQnJhbmQgU2VjdGlvbiAqL1xuICAgIC5icmFuZC1zZWN0aW9uIHtcbiAgICAgIGZsZXg6IDE7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICBjb2xvcjogd2hpdGU7XG4gICAgfVxuXG4gICAgLmJyYW5kLWxvZ28ge1xuICAgICAgbWFyZ2luLWJvdHRvbTogMjRweDtcbiAgICB9XG5cbiAgICAubG9nby1pY29uIHtcbiAgICAgIGZvbnQtc2l6ZTogODBweDtcbiAgICAgIHdpZHRoOiA4MHB4O1xuICAgICAgaGVpZ2h0OiA4MHB4O1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgZmlsdGVyOiBkcm9wLXNoYWRvdygwIDRweCA4cHggcmdiYSgwLCAwLCAwLCAwLjIpKTtcbiAgICB9XG5cbiAgICAuYnJhbmQtdGl0bGUge1xuICAgICAgZm9udC1zaXplOiAzcmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICAgIG1hcmdpbjogMCAwIDE2cHggMDtcbiAgICAgIHRleHQtc2hhZG93OiAwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjMpO1xuICAgICAgbGV0dGVyLXNwYWNpbmc6IC0xcHg7XG4gICAgfVxuXG4gICAgLmJyYW5kLXN1YnRpdGxlIHtcbiAgICAgIGZvbnQtc2l6ZTogMS4yNXJlbTtcbiAgICAgIG9wYWNpdHk6IDAuOTtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIGZvbnQtd2VpZ2h0OiAzMDA7XG4gICAgfVxuXG4gICAgLyogTG9naW4gQ2FyZCAqL1xuICAgIC5sb2dpbi1jYXJkIHtcbiAgICAgIGZsZXg6IDAgMCA0MDBweDtcbiAgICAgIG1heC13aWR0aDogNDAwcHg7XG4gICAgICBwYWRkaW5nOiAwO1xuICAgICAgYm9yZGVyLXJhZGl1czogMjBweCAhaW1wb3J0YW50O1xuICAgICAgYm94LXNoYWRvdzogMCAyMHB4IDQwcHggcmdiYSgwLCAwLCAwLCAwLjE1KSAhaW1wb3J0YW50O1xuICAgICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEwcHgpO1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk1KSAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC5jYXJkLWhlYWRlciB7XG4gICAgICBwYWRkaW5nOiAzMnB4IDMycHggMTZweDtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICB9XG5cbiAgICAubG9naW4tdGl0bGUge1xuICAgICAgZm9udC1zaXplOiAxLjc1cmVtICFpbXBvcnRhbnQ7XG4gICAgICBmb250LXdlaWdodDogNjAwICFpbXBvcnRhbnQ7XG4gICAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1kYXJrKSAhaW1wb3J0YW50O1xuICAgICAgbWFyZ2luOiAwICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgLmxvZ2luLXN1YnRpdGxlIHtcbiAgICAgIGNvbG9yOiAjNjQ3NDhiICFpbXBvcnRhbnQ7XG4gICAgICBmb250LXNpemU6IDAuOTVyZW0gIWltcG9ydGFudDtcbiAgICAgIG1hcmdpbi10b3A6IDhweCAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC5jYXJkLWNvbnRlbnQge1xuICAgICAgcGFkZGluZzogMTZweCAzMnB4IDMycHg7XG4gICAgfVxuXG4gICAgLyogRm9ybSBTdHlsaW5nICovXG4gICAgLmxvZ2luLWZvcm0ge1xuICAgICAgbWFyZ2luLWJvdHRvbTogMjRweDtcbiAgICB9XG5cbiAgICAuZm9ybS1maWVsZCB7XG4gICAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuICAgIH1cblxuICAgIC5tb2Rlcm4tZmllbGQge1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgfVxuXG4gICAgLm1vZGVybi1maWVsZCAubWF0LW1kYy1mb3JtLWZpZWxkLXdyYXBwZXIge1xuICAgICAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICB9XG5cbiAgICAvKiBMb2dpbiBCdXR0b24gKi9cbiAgICAubG9naW4tYnV0dG9uIHtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgaGVpZ2h0OiA0OHB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogMTJweCAhaW1wb3J0YW50O1xuICAgICAgZm9udC1zaXplOiAxcmVtICFpbXBvcnRhbnQ7XG4gICAgICBmb250LXdlaWdodDogNjAwICFpbXBvcnRhbnQ7XG4gICAgICB0ZXh0LXRyYW5zZm9ybTogbm9uZSAhaW1wb3J0YW50O1xuICAgICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDU5LCAxMzAsIDI0NiwgMC40KSAhaW1wb3J0YW50O1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgdmFyKC0tcHJpbWFyeS1jb2xvcikgMCUsIHZhcigtLXByaW1hcnktbGlnaHQpIDEwMCUpICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgLmxvZ2luLWJ1dHRvbjpob3ZlciB7XG4gICAgICBib3gtc2hhZG93OiAwIDZweCAxNnB4IHJnYmEoNTksIDEzMCwgMjQ2LCAwLjUpICFpbXBvcnRhbnQ7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTFweCk7XG4gICAgfVxuXG4gICAgLmxvZ2luLWJ1dHRvbjpkaXNhYmxlZCB7XG4gICAgICBvcGFjaXR5OiAwLjc7XG4gICAgICB0cmFuc2Zvcm06IG5vbmU7XG4gICAgfVxuXG4gICAgLmxvYWRpbmctY29udGVudCwgLmJ1dHRvbi1jb250ZW50IHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICBnYXA6IDhweDtcbiAgICB9XG5cbiAgICAvKiBEaXZpZGVyICovXG4gICAgLmRpdmlkZXIge1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgbWFyZ2luOiAyNHB4IDA7XG4gICAgICBjb2xvcjogIzY0NzQ4YjtcbiAgICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gICAgfVxuXG4gICAgLmRpdmlkZXI6OmJlZm9yZSB7XG4gICAgICBjb250ZW50OiAnJztcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIHRvcDogNTAlO1xuICAgICAgbGVmdDogMDtcbiAgICAgIHJpZ2h0OiAwO1xuICAgICAgaGVpZ2h0OiAxcHg7XG4gICAgICBiYWNrZ3JvdW5kOiAjZTJlOGYwO1xuICAgICAgei1pbmRleDogLTE7XG4gICAgfVxuXG4gICAgLmRpdmlkZXIgc3BhbiB7XG4gICAgICBiYWNrZ3JvdW5kOiB3aGl0ZTtcbiAgICAgIHBhZGRpbmc6IDAgMTZweDtcbiAgICB9XG5cbiAgICAvKiBEZW1vIENyZWRlbnRpYWxzICovXG4gICAgLmRlbW8tY3JlZGVudGlhbHMge1xuICAgICAgbWFyZ2luLXRvcDogMTZweDtcbiAgICB9XG5cbiAgICAuZGVtby1jYXJkIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiAxMnB4O1xuICAgICAgcGFkZGluZzogMTZweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmMGY5ZmYgMCUsICNlMGYyZmUgMTAwJSk7XG4gICAgICBib3JkZXI6IDFweCBzb2xpZCAjMGVhNWU5O1xuICAgICAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICAgIHRyYW5zaXRpb246IHZhcigtLXRyYW5zaXRpb24pO1xuICAgIH1cblxuICAgIC5kZW1vLWNhcmQ6aG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2UwZjJmZSAwJSwgI2JhZTZmZCAxMDAlKTtcbiAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4wMik7XG4gICAgfVxuXG4gICAgLmRlbW8taWNvbiB7XG4gICAgICBjb2xvcjogIzBlYTVlOTtcbiAgICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgICB9XG5cbiAgICAuZGVtby1pbmZvIHtcbiAgICAgIGZsZXg6IDE7XG4gICAgfVxuXG4gICAgLmRlbW8tdGl0bGUge1xuICAgICAgbWFyZ2luOiAwIDAgNHB4IDA7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6ICMwYzRhNmU7XG4gICAgICBmb250LXNpemU6IDAuODc1cmVtO1xuICAgIH1cblxuICAgIC5kZW1vLWRldGFpbHMge1xuICAgICAgbWFyZ2luOiAwO1xuICAgICAgZm9udC1zaXplOiAwLjhyZW07XG4gICAgICBjb2xvcjogIzA3NTk4NTtcbiAgICB9XG5cbiAgICAvKiBSZXNwb25zaXZlIERlc2lnbiAqL1xuICAgIEBtZWRpYSAobWF4LXdpZHRoOiAxMDI0cHgpIHtcbiAgICAgIC5sb2dpbi1jb250ZW50IHtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgZ2FwOiA0MHB4O1xuICAgICAgICBwYWRkaW5nOiAyNHB4O1xuICAgICAgfVxuXG4gICAgICAuYnJhbmQtc2VjdGlvbiB7XG4gICAgICAgIGZsZXg6IG5vbmU7XG4gICAgICB9XG5cbiAgICAgIC5icmFuZC10aXRsZSB7XG4gICAgICAgIGZvbnQtc2l6ZTogMi41cmVtO1xuICAgICAgfVxuXG4gICAgICAubG9naW4tY2FyZCB7XG4gICAgICAgIGZsZXg6IG5vbmU7XG4gICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICBtYXgtd2lkdGg6IDQwMHB4O1xuICAgICAgfVxuICAgIH1cblxuICAgIEBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAgICAgLmxvZ2luLWNvbnRlbnQge1xuICAgICAgICBwYWRkaW5nOiAyMHB4O1xuICAgICAgfVxuXG4gICAgICAuYnJhbmQtdGl0bGUge1xuICAgICAgICBmb250LXNpemU6IDJyZW07XG4gICAgICB9XG5cbiAgICAgIC5icmFuZC1zdWJ0aXRsZSB7XG4gICAgICAgIGZvbnQtc2l6ZTogMS4xcmVtO1xuICAgICAgfVxuXG4gICAgICAubG9nby1pY29uIHtcbiAgICAgICAgZm9udC1zaXplOiA2MHB4O1xuICAgICAgICB3aWR0aDogNjBweDtcbiAgICAgICAgaGVpZ2h0OiA2MHB4O1xuICAgICAgfVxuXG4gICAgICAubG9naW4tY2FyZCB7XG4gICAgICAgIG1heC13aWR0aDogMTAwJTtcbiAgICAgIH1cblxuICAgICAgLmNhcmQtaGVhZGVyIHtcbiAgICAgICAgcGFkZGluZzogMjRweCAyNHB4IDEycHg7XG4gICAgICB9XG5cbiAgICAgIC5jYXJkLWNvbnRlbnQge1xuICAgICAgICBwYWRkaW5nOiAxMnB4IDI0cHggMjRweDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBAbWVkaWEgKG1heC13aWR0aDogNDgwcHgpIHtcbiAgICAgIC5zaGFwZSB7XG4gICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICB9XG5cbiAgICAgIC5icmFuZC1zZWN0aW9uIHtcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgICAgIH1cblxuICAgICAgLmxvZ2luLWNvbnRlbnQge1xuICAgICAgICBnYXA6IDIwcHg7XG4gICAgICB9XG4gICAgfVxuICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ }),

/***/ 1233:
/*!****************************************************************!*\
  !*** ./src/app/components/shared/advanced-search.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdvancedSearchComponent: () => (/* binding */ AdvancedSearchComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/form-field */ 4950);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/select */ 5175);
/* harmony import */ var _angular_material_chips__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/chips */ 2772);
/* harmony import */ var _angular_material_autocomplete__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/autocomplete */ 9771);
/* harmony import */ var _angular_material_menu__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/menu */ 1034);
/* harmony import */ var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/checkbox */ 7024);
/* harmony import */ var _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/datepicker */ 1977);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/core */ 4646);
/* harmony import */ var _angular_material_expansion__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/expansion */ 9322);
/* harmony import */ var _angular_material_divider__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/divider */ 4102);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 3037);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 3900);
/* harmony import */ var _services_search_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services/search.service */ 2186);
































function AdvancedSearchComponent_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_button_8_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.searchControl.setValue(""));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "clear");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
function AdvancedSearchComponent_mat_option_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-option", 17)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "search");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const suggestion_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", suggestion_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](suggestion_r4);
  }
}
function AdvancedSearchComponent_button_12_mat_chip_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-chip", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.currentFilters.length);
  }
}
function AdvancedSearchComponent_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_button_12_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.advancedFiltersExpanded = !ctx_r2.advancedFiltersExpanded);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "filter_alt");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Filters ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, AdvancedSearchComponent_button_12_mat_chip_4_Template, 2, 1, "mat-chip", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", ctx_r2.advancedFiltersExpanded || ctx_r2.currentFilters.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.currentFilters.length > 0);
  }
}
function AdvancedSearchComponent_button_13_mat_icon_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r2.currentSort.direction === "asc" ? "arrow_upward" : "arrow_downward", " ");
  }
}
function AdvancedSearchComponent_button_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 22)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "sort");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Sort ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, AdvancedSearchComponent_button_13_mat_icon_4_Template, 2, 1, "mat-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    const sortMenu_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("matMenuTriggerFor", sortMenu_r6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.currentSort.field);
  }
}
function AdvancedSearchComponent_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_button_14_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.clearAllFilters());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "clear_all");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Clear All ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function AdvancedSearchComponent_ng_container_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_ng_container_22_Template_button_click_1_listener() {
      const field_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.onSortChange(field_r9.key, "asc"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "arrow_upward");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_ng_container_22_Template_button_click_5_listener() {
      const field_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.onSortChange(field_r9.key, "desc"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "arrow_downward");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const field_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", field_r9.label, " (A-Z) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", field_r9.label, " (Z-A) ");
  }
}
function AdvancedSearchComponent_div_23_mat_chip_6_span_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " and ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const filter_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](filter_r12.value2);
  }
}
function AdvancedSearchComponent_div_23_mat_chip_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-chip", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("removed", function AdvancedSearchComponent_div_23_mat_chip_6_Template_mat_chip_removed_0_listener() {
      const i_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r10).index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.removeFilter(i_r11));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "span", 31)(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, AdvancedSearchComponent_div_23_mat_chip_6_span_7_Template, 4, 1, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "mat-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const filter_r12 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.getFieldLabel(filter_r12.field));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r2.getOperatorLabel(filter_r12.operator, filter_r12.field), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](filter_r12.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", filter_r12.value2);
  }
}
function AdvancedSearchComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 25)(1, "div", 26)(2, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Active Filters:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 28)(5, "mat-chip-set");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](6, AdvancedSearchComponent_div_23_mat_chip_6_Template, 10, 4, "mat-chip", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r2.currentFilters);
  }
}
function AdvancedSearchComponent_mat_expansion_panel_24_mat_option_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-option", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const field_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", field_r14.key);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", field_r14.label, " ");
  }
}
function AdvancedSearchComponent_mat_expansion_panel_24_mat_option_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-option", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const operator_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", operator_r15.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", operator_r15.label, " ");
  }
}
function AdvancedSearchComponent_mat_expansion_panel_24_mat_form_field_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-form-field", 39)(1, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "To");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "input", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function AdvancedSearchComponent_mat_expansion_panel_24_mat_form_field_22_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r16);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r2.newFilter.value2, $event) || (ctx_r2.newFilter.value2 = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newFilter.value2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("type", ctx_r2.getInputType(ctx_r2.newFilter.field));
  }
}
function AdvancedSearchComponent_mat_expansion_panel_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-expansion-panel", 33)(1, "mat-expansion-panel-header")(2, "mat-panel-title")(3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "filter_alt");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, " Advanced Filters ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 34)(7, "div", 35)(8, "mat-form-field", 36)(9, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Field");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "mat-select", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("valueChange", function AdvancedSearchComponent_mat_expansion_panel_24_Template_mat_select_valueChange_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r2.newFilter.field, $event) || (ctx_r2.newFilter.field = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](12, AdvancedSearchComponent_mat_expansion_panel_24_mat_option_12_Template, 2, 2, "mat-option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "mat-form-field", 38)(14, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "Condition");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "mat-select", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("valueChange", function AdvancedSearchComponent_mat_expansion_panel_24_Template_mat_select_valueChange_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r2.newFilter.operator, $event) || (ctx_r2.newFilter.operator = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](17, AdvancedSearchComponent_mat_expansion_panel_24_mat_option_17_Template, 2, 2, "mat-option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "mat-form-field", 39)(19, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, "Value");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "input", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function AdvancedSearchComponent_mat_expansion_panel_24_Template_input_ngModelChange_21_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r2.newFilter.value, $event) || (ctx_r2.newFilter.value = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](22, AdvancedSearchComponent_mat_expansion_panel_24_mat_form_field_22_Template, 4, 2, "mat-form-field", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_mat_expansion_panel_24_Template_button_click_23_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.addFilter());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25, "add");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](26, " Add Filter ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("expanded", ctx_r2.advancedFiltersExpanded);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("value", ctx_r2.newFilter.field);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r2.searchFields);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("value", ctx_r2.newFilter.operator);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r2.getOperatorsForField(ctx_r2.newFilter.field));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newFilter.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("type", ctx_r2.getInputType(ctx_r2.newFilter.field));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.shouldShowSecondValue(ctx_r2.newFilter.operator));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx_r2.newFilter.field || !ctx_r2.newFilter.value);
  }
}
class AdvancedSearchComponent {
  constructor(searchService) {
    this.searchService = searchService;
    this.placeholder = 'Search...';
    this.searchFields = [];
    this.suggestions = [];
    this.showAdvancedFilters = true;
    this.showSortOptions = true;
    this.searchChange = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.suggestionRequested = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.searchControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControl('');
    this.filteredSuggestions = [];
    this.currentFilters = [];
    this.currentSort = {
      field: '',
      direction: 'asc'
    };
    // New filter form
    this.newFilter = {
      field: '',
      operator: 'contains',
      value: '',
      value2: ''
    };
    this.advancedFiltersExpanded = false;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    // Operator options for different data types
    this.operatorOptions = {
      string: [{
        value: 'contains',
        label: 'Contains'
      }, {
        value: 'equals',
        label: 'Equals'
      }, {
        value: 'startsWith',
        label: 'Starts with'
      }, {
        value: 'endsWith',
        label: 'Ends with'
      }],
      number: [{
        value: 'equals',
        label: 'Equals'
      }, {
        value: 'greaterThan',
        label: 'Greater than'
      }, {
        value: 'lessThan',
        label: 'Less than'
      }, {
        value: 'greaterThanOrEqual',
        label: 'Greater than or equal'
      }, {
        value: 'lessThanOrEqual',
        label: 'Less than or equal'
      }, {
        value: 'between',
        label: 'Between'
      }],
      date: [{
        value: 'equals',
        label: 'On date'
      }, {
        value: 'greaterThan',
        label: 'After'
      }, {
        value: 'lessThan',
        label: 'Before'
      }, {
        value: 'between',
        label: 'Between dates'
      }],
      boolean: [{
        value: 'equals',
        label: 'Equals'
      }],
      select: [{
        value: 'equals',
        label: 'Equals'
      }]
    };
  }
  ngOnInit() {
    // Setup search term autocomplete
    this.searchControl.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.startWith)(''), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.takeUntil)(this.destroy$)).subscribe(value => {
      if (typeof value === 'string') {
        this.filterSuggestions(value);
        this.suggestionRequested.emit(value);
        this.emitSearchCriteria();
      }
    });
    // Setup suggestions filtering
    this.filterSuggestions('');
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  filterSuggestions(value) {
    if (!value) {
      this.filteredSuggestions = this.suggestions.slice(0, 10);
      return;
    }
    const filterValue = value.toLowerCase();
    this.filteredSuggestions = this.suggestions.filter(suggestion => suggestion.toLowerCase().includes(filterValue)).slice(0, 10);
  }
  addFilter() {
    if (!this.newFilter.field || !this.newFilter.value) return;
    const fieldConfig = this.searchFields.find(f => f.key === this.newFilter.field);
    if (!fieldConfig) return;
    const filter = {
      field: this.newFilter.field,
      operator: this.newFilter.operator,
      value: this.newFilter.value,
      dataType: fieldConfig.type
    };
    if (this.newFilter.operator === 'between' && this.newFilter.value2) {
      filter.value2 = this.newFilter.value2;
    }
    // Replace existing filter for the same field or add new one
    const existingIndex = this.currentFilters.findIndex(f => f.field === filter.field);
    if (existingIndex >= 0) {
      this.currentFilters[existingIndex] = filter;
    } else {
      this.currentFilters.push(filter);
    }
    // Reset form
    this.newFilter = {
      field: '',
      operator: 'contains',
      value: '',
      value2: ''
    };
    this.emitSearchCriteria();
  }
  removeFilter(index) {
    this.currentFilters.splice(index, 1);
    this.emitSearchCriteria();
  }
  clearAllFilters() {
    this.currentFilters = [];
    this.searchControl.setValue('');
    this.currentSort = {
      field: '',
      direction: 'asc'
    };
    this.emitSearchCriteria();
  }
  onSortChange(field, direction) {
    this.currentSort = {
      field,
      direction
    };
    this.emitSearchCriteria();
  }
  getOperatorsForField(fieldKey) {
    const field = this.searchFields.find(f => f.key === fieldKey);
    if (!field) return [];
    if (field.operators) {
      return field.operators.map(op => this.operatorOptions[field.type]?.find(opt => opt.value === op)).filter(Boolean);
    }
    const operators = this.operatorOptions[field.type] || [];
    return [...operators];
  }
  getFieldLabel(fieldKey) {
    const field = this.searchFields.find(f => f.key === fieldKey);
    return field ? field.label : fieldKey;
  }
  getOperatorLabel(operator, fieldKey) {
    const field = this.searchFields.find(f => f.key === fieldKey);
    if (!field) return operator;
    const operatorOption = this.operatorOptions[field.type]?.find(op => op.value === operator);
    return operatorOption ? operatorOption.label : operator;
  }
  shouldShowSecondValue(operator) {
    return operator === 'between';
  }
  getInputType(fieldKey) {
    const field = this.searchFields.find(f => f.key === fieldKey);
    if (!field) return 'text';
    switch (field.type) {
      case 'number':
        return 'number';
      case 'date':
        return 'date';
      case 'boolean':
        return 'checkbox';
      default:
        return 'text';
    }
  }
  emitSearchCriteria() {
    const criteria = {
      searchTerm: this.searchControl.value || '',
      filters: this.currentFilters,
      sortField: this.currentSort.field,
      sortDirection: this.currentSort.direction,
      page: 1,
      pageSize: 10
    };
    this.searchChange.emit(criteria);
  }
  // Method to update suggestions from parent component
  updateSuggestions(suggestions) {
    this.suggestions = suggestions;
    this.filterSuggestions(this.searchControl.value || '');
  }
  static {
    this.ɵfac = function AdvancedSearchComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AdvancedSearchComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_services_search_service__WEBPACK_IMPORTED_MODULE_0__.SearchService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: AdvancedSearchComponent,
      selectors: [["app-advanced-search"]],
      inputs: {
        placeholder: "placeholder",
        searchFields: "searchFields",
        suggestions: "suggestions",
        showAdvancedFilters: "showAdvancedFilters",
        showSortOptions: "showSortOptions"
      },
      outputs: {
        searchChange: "searchChange",
        suggestionRequested: "suggestionRequested"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
      decls: 25,
      vars: 11,
      consts: [["auto", "matAutocomplete"], ["sortMenu", "matMenu"], [1, "advanced-search-container"], [1, "search-bar"], ["appearance", "outline", 1, "search-field"], ["matPrefix", ""], ["matInput", "", 3, "formControl", "matAutocomplete"], ["matSuffix", "", "mat-icon-button", "", 3, "click", 4, "ngIf"], [3, "value", 4, "ngFor", "ngForOf"], ["mat-stroked-button", "", "class", "filters-toggle", 3, "active", "click", 4, "ngIf"], ["mat-stroked-button", "", "class", "sort-button", 3, "matMenuTriggerFor", 4, "ngIf"], ["mat-button", "", "color", "warn", "class", "clear-button", 3, "click", 4, "ngIf"], ["mat-menu-item", "", 3, "click"], [4, "ngFor", "ngForOf"], ["class", "active-filters", 4, "ngIf"], ["class", "filters-panel", 3, "expanded", 4, "ngIf"], ["matSuffix", "", "mat-icon-button", "", 3, "click"], [3, "value"], [1, "suggestion-text"], ["mat-stroked-button", "", 1, "filters-toggle", 3, "click"], ["class", "filter-count", 4, "ngIf"], [1, "filter-count"], ["mat-stroked-button", "", 1, "sort-button", 3, "matMenuTriggerFor"], [4, "ngIf"], ["mat-button", "", "color", "warn", 1, "clear-button", 3, "click"], [1, "active-filters"], [1, "filters-header"], [1, "filters-label"], [1, "filter-chips"], ["class", "filter-chip", 3, "removed", 4, "ngFor", "ngForOf"], [1, "filter-chip", 3, "removed"], [1, "filter-content"], ["matChipRemove", ""], [1, "filters-panel", 3, "expanded"], [1, "filter-form"], [1, "filter-row"], ["appearance", "outline", 1, "field-select"], [3, "valueChange", "value"], ["appearance", "outline", 1, "operator-select"], ["appearance", "outline", 1, "value-input"], ["matInput", "", 3, "ngModelChange", "ngModel", "type"], ["appearance", "outline", "class", "value-input", 4, "ngIf"], ["mat-raised-button", "", "color", "primary", 1, "add-filter-btn", 3, "click", "disabled"]],
      template: function AdvancedSearchComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 2)(1, "div", 3)(2, "mat-form-field", 4)(3, "mat-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "mat-icon", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "search");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "input", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, AdvancedSearchComponent_button_8_Template, 3, 0, "button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "mat-autocomplete", null, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](11, AdvancedSearchComponent_mat_option_11_Template, 5, 2, "mat-option", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](12, AdvancedSearchComponent_button_12_Template, 5, 3, "button", 9)(13, AdvancedSearchComponent_button_13_Template, 5, 2, "button", 10)(14, AdvancedSearchComponent_button_14_Template, 4, 0, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "mat-menu", null, 1)(17, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function AdvancedSearchComponent_Template_button_click_17_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.onSortChange("", "asc"));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19, "clear");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, " No sorting ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](21, "mat-divider");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](22, AdvancedSearchComponent_ng_container_22_Template, 9, 2, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](23, AdvancedSearchComponent_div_23_Template, 7, 1, "div", 14)(24, AdvancedSearchComponent_mat_expansion_panel_24_Template, 27, 9, "mat-expansion-panel", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          const auto_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.placeholder);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formControl", ctx.searchControl)("matAutocomplete", auto_r17);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.searchControl.value);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.filteredSuggestions);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.showAdvancedFilters);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.showSortOptions && ctx.searchFields.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.searchControl.value || ctx.currentFilters.length > 0 || ctx.currentSort.field);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.searchFields);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.currentFilters.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.showAdvancedFilters);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlDirective, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatPrefix, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_7__.MatSuffix, _angular_material_input__WEBPACK_IMPORTED_MODULE_8__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_8__.MatInput, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIcon, _angular_material_button__WEBPACK_IMPORTED_MODULE_10__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_10__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_10__.MatIconButton, _angular_material_select__WEBPACK_IMPORTED_MODULE_11__.MatSelectModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_11__.MatSelect, _angular_material_core__WEBPACK_IMPORTED_MODULE_12__.MatOption, _angular_material_chips__WEBPACK_IMPORTED_MODULE_13__.MatChipsModule, _angular_material_chips__WEBPACK_IMPORTED_MODULE_13__.MatChip, _angular_material_chips__WEBPACK_IMPORTED_MODULE_13__.MatChipRemove, _angular_material_chips__WEBPACK_IMPORTED_MODULE_13__.MatChipSet, _angular_material_autocomplete__WEBPACK_IMPORTED_MODULE_14__.MatAutocompleteModule, _angular_material_autocomplete__WEBPACK_IMPORTED_MODULE_14__.MatAutocomplete, _angular_material_autocomplete__WEBPACK_IMPORTED_MODULE_14__.MatAutocompleteTrigger, _angular_material_menu__WEBPACK_IMPORTED_MODULE_15__.MatMenuModule, _angular_material_menu__WEBPACK_IMPORTED_MODULE_15__.MatMenu, _angular_material_menu__WEBPACK_IMPORTED_MODULE_15__.MatMenuItem, _angular_material_menu__WEBPACK_IMPORTED_MODULE_15__.MatMenuTrigger, _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_16__.MatCheckboxModule, _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_17__.MatDatepickerModule, _angular_material_core__WEBPACK_IMPORTED_MODULE_12__.MatNativeDateModule, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_18__.MatExpansionModule, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_18__.MatExpansionPanel, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_18__.MatExpansionPanelHeader, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_18__.MatExpansionPanelTitle, _angular_material_divider__WEBPACK_IMPORTED_MODULE_19__.MatDividerModule, _angular_material_divider__WEBPACK_IMPORTED_MODULE_19__.MatDivider],
      styles: [".advanced-search-container[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.search-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n.search-bar[_ngcontent-%COMP%]   .search-field[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 300px;\n}\n.search-bar[_ngcontent-%COMP%]   .filters-toggle[_ngcontent-%COMP%] {\n  position: relative;\n  transition: all 0.2s ease;\n}\n.search-bar[_ngcontent-%COMP%]   .filters-toggle.active[_ngcontent-%COMP%] {\n  background-color: var(--primary-color);\n  color: white;\n}\n.search-bar[_ngcontent-%COMP%]   .filters-toggle[_ngcontent-%COMP%]   .filter-count[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  background-color: rgba(255, 255, 255, 0.2);\n  color: inherit;\n  font-size: 12px;\n  min-height: 20px;\n  height: 20px;\n  padding: 0 6px;\n}\n.search-bar[_ngcontent-%COMP%]   .sort-button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.search-bar[_ngcontent-%COMP%]   .clear-button[_ngcontent-%COMP%] {\n  color: #f44336;\n  border-color: #f44336;\n}\n.search-bar[_ngcontent-%COMP%]   .clear-button[_ngcontent-%COMP%]:hover {\n  background-color: rgba(244, 67, 54, 0.04);\n}\n\n.active-filters[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  padding: 12px;\n  background-color: #f5f5f5;\n  border-radius: 8px;\n  border-left: 4px solid var(--primary-color);\n}\n.active-filters[_ngcontent-%COMP%]   .filters-header[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\n.active-filters[_ngcontent-%COMP%]   .filters-header[_ngcontent-%COMP%]   .filters-label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--text-primary);\n  font-size: 14px;\n}\n.active-filters[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%] {\n  margin: 4px 8px 4px 0;\n  background-color: white;\n  border: 1px solid var(--border-color);\n}\n.active-filters[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%]   .filter-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 13px;\n}\n.active-filters[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%]   .filter-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n}\n.active-filters[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%]   .filter-content[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  background-color: #e3f2fd;\n  padding: 2px 6px;\n  border-radius: 4px;\n  font-style: normal;\n  font-weight: 500;\n}\n\n.filters-panel[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  border: 1px solid var(--border-color);\n  border-radius: 8px;\n}\n.filters-panel[_ngcontent-%COMP%]   .mat-expansion-panel-header[_ngcontent-%COMP%] {\n  padding: 0 16px;\n  height: 56px;\n}\n.filters-panel[_ngcontent-%COMP%]   .mat-expansion-panel-header[_ngcontent-%COMP%]   .mat-panel-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--text-primary);\n}\n.filters-panel[_ngcontent-%COMP%]   .filter-form[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.filters-panel[_ngcontent-%COMP%]   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.filters-panel[_ngcontent-%COMP%]   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .field-select[_ngcontent-%COMP%] {\n  min-width: 150px;\n  flex: 1;\n}\n.filters-panel[_ngcontent-%COMP%]   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .operator-select[_ngcontent-%COMP%] {\n  min-width: 120px;\n  flex: 1;\n}\n.filters-panel[_ngcontent-%COMP%]   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .value-input[_ngcontent-%COMP%] {\n  min-width: 120px;\n  flex: 1;\n}\n.filters-panel[_ngcontent-%COMP%]   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .add-filter-btn[_ngcontent-%COMP%] {\n  height: 56px;\n  padding: 0 16px;\n  white-space: nowrap;\n}\n\n.suggestion-text[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  flex: 1;\n}\n\n\n\n@media (max-width: 768px) {\n  .search-bar[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .search-bar[_ngcontent-%COMP%]   .search-field[_ngcontent-%COMP%] {\n    min-width: unset;\n    width: 100%;\n  }\n  .search-bar[_ngcontent-%COMP%]   .filters-toggle[_ngcontent-%COMP%], \n   .search-bar[_ngcontent-%COMP%]   .sort-button[_ngcontent-%COMP%], \n   .search-bar[_ngcontent-%COMP%]   .clear-button[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .field-select[_ngcontent-%COMP%], \n   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .operator-select[_ngcontent-%COMP%], \n   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .value-input[_ngcontent-%COMP%], \n   .filter-form[_ngcontent-%COMP%]   .filter-row[_ngcontent-%COMP%]   .add-filter-btn[_ngcontent-%COMP%] {\n    min-width: unset;\n    width: 100%;\n  }\n  .active-filters[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%] {\n    margin: 4px 0;\n    width: 100%;\n  }\n  .active-filters[_ngcontent-%COMP%]   .filter-chips[_ngcontent-%COMP%]   .filter-chip[_ngcontent-%COMP%]   .filter-content[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    justify-content: space-between;\n  }\n}\n\n\n.search-field[_ngcontent-%COMP%]   .mat-form-field-wrapper[_ngcontent-%COMP%] {\n  transition: all 0.3s ease;\n}\n\n.search-field[_ngcontent-%COMP%]:focus-within   .mat-form-field-wrapper[_ngcontent-%COMP%] {\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n}\n\n.filter-chip[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideIn 0.3s ease;\n}\n\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateX(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n\n\n.mat-autocomplete-panel[_ngcontent-%COMP%]   .mat-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 12px 16px;\n}\n.mat-autocomplete-panel[_ngcontent-%COMP%]   .mat-option[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-right: 12px;\n}\n.mat-autocomplete-panel[_ngcontent-%COMP%]   .mat-option[_ngcontent-%COMP%]:hover {\n  background-color: #f5f5f5;\n}\n\n\n\n.mat-form-field-appearance-outline[_ngcontent-%COMP%]   .mat-form-field-outline[_ngcontent-%COMP%] {\n  border-radius: 8px;\n}\n.mat-form-field-appearance-outline.mat-focused[_ngcontent-%COMP%]   .mat-form-field-outline-thick[_ngcontent-%COMP%] {\n  border-width: 2px;\n}\n\n\n\n.search-highlight[_ngcontent-%COMP%] {\n  background-color: yellow;\n  padding: 1px 2px;\n  border-radius: 2px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9zaGFyZWQvYWR2YW5jZWQtc2VhcmNoLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsbUJBQUE7QUFDRjs7QUFFQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFDRjtBQUNFO0VBQ0UsT0FBQTtFQUNBLGdCQUFBO0FBQ0o7QUFFRTtFQUNFLGtCQUFBO0VBQ0EseUJBQUE7QUFBSjtBQUVJO0VBQ0Usc0NBQUE7RUFDQSxZQUFBO0FBQU47QUFHSTtFQUNFLGdCQUFBO0VBQ0EsMENBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsWUFBQTtFQUNBLGNBQUE7QUFETjtBQUtFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtBQUhKO0FBTUU7RUFDRSxjQUFBO0VBQ0EscUJBQUE7QUFKSjtBQU1JO0VBQ0UseUNBQUE7QUFKTjs7QUFTQTtFQUNFLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSwyQ0FBQTtBQU5GO0FBUUU7RUFDRSxrQkFBQTtBQU5KO0FBUUk7RUFDRSxnQkFBQTtFQUNBLDBCQUFBO0VBQ0EsZUFBQTtBQU5OO0FBV0k7RUFDRSxxQkFBQTtFQUNBLHVCQUFBO0VBQ0EscUNBQUE7QUFUTjtBQVdNO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGVBQUE7QUFUUjtBQVdRO0VBQ0UsMkJBQUE7QUFUVjtBQVlRO0VBQ0UseUJBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQVZWOztBQWlCQTtFQUNFLG1CQUFBO0VBQ0EscUNBQUE7RUFDQSxrQkFBQTtBQWRGO0FBZ0JFO0VBQ0UsZUFBQTtFQUNBLFlBQUE7QUFkSjtBQWdCSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSwwQkFBQTtBQWROO0FBa0JFO0VBQ0UsYUFBQTtBQWhCSjtBQWtCSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxlQUFBO0FBaEJOO0FBa0JNO0VBQ0UsZ0JBQUE7RUFDQSxPQUFBO0FBaEJSO0FBbUJNO0VBQ0UsZ0JBQUE7RUFDQSxPQUFBO0FBakJSO0FBb0JNO0VBQ0UsZ0JBQUE7RUFDQSxPQUFBO0FBbEJSO0FBcUJNO0VBQ0UsWUFBQTtFQUNBLGVBQUE7RUFDQSxtQkFBQTtBQW5CUjs7QUF5QkE7RUFDRSxnQkFBQTtFQUNBLE9BQUE7QUF0QkY7O0FBeUJBLHNCQUFBO0FBQ0E7RUFDRTtJQUNFLHNCQUFBO0lBQ0Esb0JBQUE7RUF0QkY7RUF3QkU7SUFDRSxnQkFBQTtJQUNBLFdBQUE7RUF0Qko7RUF5QkU7OztJQUdFLFdBQUE7SUFDQSx1QkFBQTtFQXZCSjtFQTJCQTtJQUNFLHNCQUFBO0lBQ0Esb0JBQUE7RUF6QkY7RUEyQkU7Ozs7SUFJRSxnQkFBQTtJQUNBLFdBQUE7RUF6Qko7RUE4QkU7SUFDRSxhQUFBO0lBQ0EsV0FBQTtFQTVCSjtFQThCSTtJQUNFLGVBQUE7SUFDQSw4QkFBQTtFQTVCTjtBQUNGO0FBaUNBLGlDQUFBO0FBQ0E7RUFDRSx5QkFBQTtBQS9CRjs7QUFrQ0E7RUFDRSx3Q0FBQTtBQS9CRjs7QUFrQ0E7RUFDRSw0QkFBQTtBQS9CRjs7QUFrQ0E7RUFDRTtJQUNFLFVBQUE7SUFDQSw0QkFBQTtFQS9CRjtFQWlDQTtJQUNFLFVBQUE7SUFDQSx3QkFBQTtFQS9CRjtBQUNGO0FBa0NBLGdDQUFBO0FBRUU7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtBQWpDSjtBQW1DSTtFQUNFLDRCQUFBO0VBQ0Esa0JBQUE7QUFqQ047QUFvQ0k7RUFDRSx5QkFBQTtBQWxDTjs7QUF1Q0EsZ0NBQUE7QUFFRTtFQUNFLGtCQUFBO0FBckNKO0FBd0NFO0VBQ0UsaUJBQUE7QUF0Q0o7O0FBMENBLGdDQUFBO0FBQ0E7RUFDRSx3QkFBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7QUF2Q0YiLCJzb3VyY2VzQ29udGVudCI6WyIuYWR2YW5jZWQtc2VhcmNoLWNvbnRhaW5lciB7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxufVxyXG5cclxuLnNlYXJjaC1iYXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDEycHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMTZweDtcclxuICBmbGV4LXdyYXA6IHdyYXA7XHJcblxyXG4gIC5zZWFyY2gtZmllbGQge1xyXG4gICAgZmxleDogMTtcclxuICAgIG1pbi13aWR0aDogMzAwcHg7XHJcbiAgfVxyXG5cclxuICAuZmlsdGVycy10b2dnbGUge1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgdHJhbnNpdGlvbjogYWxsIDAuMnMgZWFzZTtcclxuXHJcbiAgICAmLmFjdGl2ZSB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xyXG4gICAgICBjb2xvcjogd2hpdGU7XHJcbiAgICB9XHJcblxyXG4gICAgLmZpbHRlci1jb3VudCB7XHJcbiAgICAgIG1hcmdpbi1sZWZ0OiA4cHg7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4yKTtcclxuICAgICAgY29sb3I6IGluaGVyaXQ7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgICAgbWluLWhlaWdodDogMjBweDtcclxuICAgICAgaGVpZ2h0OiAyMHB4O1xyXG4gICAgICBwYWRkaW5nOiAwIDZweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5zb3J0LWJ1dHRvbiB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGdhcDogNHB4O1xyXG4gIH1cclxuXHJcbiAgLmNsZWFyLWJ1dHRvbiB7XHJcbiAgICBjb2xvcjogI2Y0NDMzNjtcclxuICAgIGJvcmRlci1jb2xvcjogI2Y0NDMzNjtcclxuXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNDQsIDY3LCA1NCwgMC4wNCk7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4uYWN0aXZlLWZpbHRlcnMge1xyXG4gIG1hcmdpbi1ib3R0b206IDE2cHg7XHJcbiAgcGFkZGluZzogMTJweDtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkIHZhcigtLXByaW1hcnktY29sb3IpO1xyXG5cclxuICAuZmlsdGVycy1oZWFkZXIge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogOHB4O1xyXG5cclxuICAgIC5maWx0ZXJzLWxhYmVsIHtcclxuICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgICAgY29sb3I6IHZhcigtLXRleHQtcHJpbWFyeSk7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5maWx0ZXItY2hpcHMge1xyXG4gICAgLmZpbHRlci1jaGlwIHtcclxuICAgICAgbWFyZ2luOiA0cHggOHB4IDRweCAwO1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB3aGl0ZTtcclxuICAgICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYm9yZGVyLWNvbG9yKTtcclxuXHJcbiAgICAgIC5maWx0ZXItY29udGVudCB7XHJcbiAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgIGdhcDogNHB4O1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuXHJcbiAgICAgICAgc3Ryb25nIHtcclxuICAgICAgICAgIGNvbG9yOiB2YXIoLS1wcmltYXJ5LWNvbG9yKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGVtIHtcclxuICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNlM2YyZmQ7XHJcbiAgICAgICAgICBwYWRkaW5nOiAycHggNnB4O1xyXG4gICAgICAgICAgYm9yZGVyLXJhZGl1czogNHB4O1xyXG4gICAgICAgICAgZm9udC1zdHlsZTogbm9ybWFsO1xyXG4gICAgICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi5maWx0ZXJzLXBhbmVsIHtcclxuICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJvcmRlci1jb2xvcik7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG5cclxuICAubWF0LWV4cGFuc2lvbi1wYW5lbC1oZWFkZXIge1xyXG4gICAgcGFkZGluZzogMCAxNnB4O1xyXG4gICAgaGVpZ2h0OiA1NnB4O1xyXG5cclxuICAgIC5tYXQtcGFuZWwtdGl0bGUge1xyXG4gICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICBnYXA6IDhweDtcclxuICAgICAgY29sb3I6IHZhcigtLXRleHQtcHJpbWFyeSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuZmlsdGVyLWZvcm0ge1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuXHJcbiAgICAuZmlsdGVyLXJvdyB7XHJcbiAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICAgIGdhcDogMTJweDtcclxuICAgICAgZmxleC13cmFwOiB3cmFwO1xyXG5cclxuICAgICAgLmZpZWxkLXNlbGVjdCB7XHJcbiAgICAgICAgbWluLXdpZHRoOiAxNTBweDtcclxuICAgICAgICBmbGV4OiAxO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAub3BlcmF0b3Itc2VsZWN0IHtcclxuICAgICAgICBtaW4td2lkdGg6IDEyMHB4O1xyXG4gICAgICAgIGZsZXg6IDE7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC52YWx1ZS1pbnB1dCB7XHJcbiAgICAgICAgbWluLXdpZHRoOiAxMjBweDtcclxuICAgICAgICBmbGV4OiAxO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAuYWRkLWZpbHRlci1idG4ge1xyXG4gICAgICAgIGhlaWdodDogNTZweDtcclxuICAgICAgICBwYWRkaW5nOiAwIDE2cHg7XHJcbiAgICAgICAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLnN1Z2dlc3Rpb24tdGV4dCB7XHJcbiAgbWFyZ2luLWxlZnQ6IDhweDtcclxuICBmbGV4OiAxO1xyXG59XHJcblxyXG4vKiBNb2JpbGUgUmVzcG9uc2l2ZSAqL1xyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAuc2VhcmNoLWJhciB7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XHJcblxyXG4gICAgLnNlYXJjaC1maWVsZCB7XHJcbiAgICAgIG1pbi13aWR0aDogdW5zZXQ7XHJcbiAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgfVxyXG5cclxuICAgIC5maWx0ZXJzLXRvZ2dsZSxcclxuICAgIC5zb3J0LWJ1dHRvbixcclxuICAgIC5jbGVhci1idXR0b24ge1xyXG4gICAgICB3aWR0aDogMTAwJTtcclxuICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuZmlsdGVyLWZvcm0gLmZpbHRlci1yb3cge1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xyXG5cclxuICAgIC5maWVsZC1zZWxlY3QsXHJcbiAgICAub3BlcmF0b3Itc2VsZWN0LFxyXG4gICAgLnZhbHVlLWlucHV0LFxyXG4gICAgLmFkZC1maWx0ZXItYnRuIHtcclxuICAgICAgbWluLXdpZHRoOiB1bnNldDtcclxuICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuYWN0aXZlLWZpbHRlcnMgLmZpbHRlci1jaGlwcyB7XHJcbiAgICAuZmlsdGVyLWNoaXAge1xyXG4gICAgICBtYXJnaW46IDRweCAwO1xyXG4gICAgICB3aWR0aDogMTAwJTtcclxuXHJcbiAgICAgIC5maWx0ZXItY29udGVudCB7XHJcbiAgICAgICAgZmxleC13cmFwOiB3cmFwO1xyXG4gICAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLyogTG9hZGluZyBhbmQgQW5pbWF0aW9uIFN0YXRlcyAqL1xyXG4uc2VhcmNoLWZpZWxkIC5tYXQtZm9ybS1maWVsZC13cmFwcGVyIHtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG59XHJcblxyXG4uc2VhcmNoLWZpZWxkOmZvY3VzLXdpdGhpbiAubWF0LWZvcm0tZmllbGQtd3JhcHBlciB7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcclxufVxyXG5cclxuLmZpbHRlci1jaGlwIHtcclxuICBhbmltYXRpb246IHNsaWRlSW4gMC4zcyBlYXNlO1xyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNsaWRlSW4ge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtMjBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMCk7XHJcbiAgfVxyXG59XHJcblxyXG4vKiBDdXN0b20gYXV0b2NvbXBsZXRlIHN0eWxpbmcgKi9cclxuLm1hdC1hdXRvY29tcGxldGUtcGFuZWwge1xyXG4gIC5tYXQtb3B0aW9uIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgcGFkZGluZzogMTJweCAxNnB4O1xyXG5cclxuICAgIG1hdC1pY29uIHtcclxuICAgICAgY29sb3I6IHZhcigtLXRleHQtc2Vjb25kYXJ5KTtcclxuICAgICAgbWFyZ2luLXJpZ2h0OiAxMnB4O1xyXG4gICAgfVxyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLyogRW5oYW5jZWQgZm9ybSBmaWVsZCBzdHlsaW5nICovXHJcbi5tYXQtZm9ybS1maWVsZC1hcHBlYXJhbmNlLW91dGxpbmUge1xyXG4gIC5tYXQtZm9ybS1maWVsZC1vdXRsaW5lIHtcclxuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICB9XHJcblxyXG4gICYubWF0LWZvY3VzZWQgLm1hdC1mb3JtLWZpZWxkLW91dGxpbmUtdGhpY2sge1xyXG4gICAgYm9yZGVyLXdpZHRoOiAycHg7XHJcbiAgfVxyXG59XHJcblxyXG4vKiBTZWFyY2ggcmVzdWx0cyBoaWdobGlnaHRpbmcgKi9cclxuLnNlYXJjaC1oaWdobGlnaHQge1xyXG4gIGJhY2tncm91bmQtY29sb3I6IHllbGxvdztcclxuICBwYWRkaW5nOiAxcHggMnB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDJweDtcclxufSJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 5905:
/*!***********************************************************************!*\
  !*** ./src/app/components/worker-classes/worker-classes.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkerClassesComponent: () => (/* binding */ WorkerClassesComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/table */ 7697);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/form-field */ 4950);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/tooltip */ 640);
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/tabs */ 8223);
/* harmony import */ var _angular_material_chips__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/chips */ 2772);
/* harmony import */ var _angular_material_expansion__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/expansion */ 9322);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 2510);
/* harmony import */ var _shared_advanced_search_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../shared/advanced-search.component */ 1233);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services */ 8379);






























const _c0 = () => ["name", "email", "billingLimit", "companyName"];
function WorkerClassesComponent_div_9_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("(filtered from ", ctx_r0.workerClasses.length, " total)");
  }
}
function WorkerClassesComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29)(1, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, WorkerClassesComponent_div_9_span_3_Template, 2, 1, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", ctx_r0.searchResult.data.length, " of ", ctx_r0.searchResult.totalCount, " worker classes ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.searchResult.data.length !== ctx_r0.workerClasses.length);
  }
}
function WorkerClassesComponent_mat_header_cell_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 32)(1, "div", 33)(2, "mat-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "work");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Class Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkerClassesComponent_mat_cell_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 36)(1, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const workerClass_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", workerClass_r2.name, " ");
  }
}
function WorkerClassesComponent_mat_header_cell_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 38)(1, "div", 33)(2, "mat-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "attach_money");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Billing Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkerClassesComponent_mat_cell_25_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 41)(1, "mat-icon", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const workerClass_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("$", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](5, 1, workerClass_r3.billingLimit, "1.2-2"), "");
  }
}
function WorkerClassesComponent_mat_cell_25_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 44)(1, "mat-icon", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "all_inclusive");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "No Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function WorkerClassesComponent_mat_cell_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, WorkerClassesComponent_mat_cell_25_div_1_Template, 6, 4, "div", 40)(2, WorkerClassesComponent_mat_cell_25_ng_template_2_Template, 5, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const workerClass_r3 = ctx.$implicit;
    const noLimit_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", workerClass_r3.billingLimit)("ngIfElse", noLimit_r4);
  }
}
function WorkerClassesComponent_mat_header_cell_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 46)(1, "div", 33)(2, "mat-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "people");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Workers");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkerClassesComponent_mat_cell_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 47)(1, "div", 48)(2, "mat-icon", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "person");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const workerClass_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](workerClass_r5.workerCount);
  }
}
function WorkerClassesComponent_mat_header_cell_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 51)(1, "div", 33)(2, "mat-icon", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkerClassesComponent_mat_cell_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 52)(1, "div", 53)(2, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_cell_31_Template_button_click_2_listener() {
      const workerClass_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.viewWorkersInClass(workerClass_r7.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "group");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_cell_31_Template_button_click_5_listener() {
      const workerClass_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.viewEffectiveLimits(workerClass_r7.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "analytics");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "button", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_cell_31_Template_button_click_8_listener() {
      const workerClass_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.editWorkerClass(workerClass_r7));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "edit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "button", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_cell_31_Template_button_click_11_listener() {
      const workerClass_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.deleteWorkerClass(workerClass_r7.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "delete");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
}
function WorkerClassesComponent_mat_header_row_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "mat-header-row", 58);
  }
}
function WorkerClassesComponent_mat_row_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "mat-row", 59);
  }
}
function WorkerClassesComponent_mat_card_34_mat_error_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Class name is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_34_mat_error_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Billing limit must be greater than 0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-card", 60)(1, "mat-card-header")(2, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "mat-card-content")(5, "form", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function WorkerClassesComponent_mat_card_34_Template_form_ngSubmit_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.saveWorkerClass());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 62)(7, "mat-form-field", 63)(8, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "Class Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "input", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, WorkerClassesComponent_mat_card_34_mat_error_11_Template, 2, 0, "mat-error", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 62)(13, "mat-form-field", 63)(14, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "Billing Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "input", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18, "Leave empty for no limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](19, WorkerClassesComponent_mat_card_34_mat_error_19_Template, 2, 0, "mat-error", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "div", 66)(21, "button", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_card_34_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.cancelForm());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.editingWorkerClass ? "Edit Worker Class" : "Add New Worker Class");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx_r0.workerClassForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_3_0 = ctx_r0.workerClassForm.get("name")) == null ? null : tmp_3_0.hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_4_0 = ctx_r0.workerClassForm.get("billingLimit")) == null ? null : tmp_4_0.hasError("min"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r0.workerClassForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r0.editingWorkerClass ? "Update" : "Save", " ");
  }
}
function WorkerClassesComponent_mat_card_35_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 79)(1, "mat-icon", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "refresh");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " Loading workers... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 81)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "group_off");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "No workers assigned to this class");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_th_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "th", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Worker Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_td_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "td", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](worker_r10.name);
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_th_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "th", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_td_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "td", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](worker_r11.email);
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_th_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "th", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Individual Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_td_9_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, worker_r12.billingLimit));
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_td_9_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "No individual limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_td_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "td", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, WorkerClassesComponent_mat_card_35_mat_table_15_td_9_span_1_Template, 3, 3, "span", 31)(2, WorkerClassesComponent_mat_card_35_mat_table_15_td_9_span_2_Template, 2, 0, "span", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r12 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", worker_r12.billingLimit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !worker_r12.billingLimit);
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_th_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "th", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Company");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_td_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "td", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](worker_r13.companyName);
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_tr_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "tr", 93);
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "tr", 94);
  }
}
function WorkerClassesComponent_mat_card_35_mat_table_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-table", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](1, 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, WorkerClassesComponent_mat_card_35_mat_table_15_th_2_Template, 2, 0, "th", 83)(3, WorkerClassesComponent_mat_card_35_mat_table_15_td_3_Template, 2, 1, "td", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](4, 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, WorkerClassesComponent_mat_card_35_mat_table_15_th_5_Template, 2, 0, "th", 83)(6, WorkerClassesComponent_mat_card_35_mat_table_15_td_6_Template, 2, 1, "td", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](7, 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, WorkerClassesComponent_mat_card_35_mat_table_15_th_8_Template, 2, 0, "th", 83)(9, WorkerClassesComponent_mat_card_35_mat_table_15_td_9_Template, 3, 2, "td", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](10, 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, WorkerClassesComponent_mat_card_35_mat_table_15_th_11_Template, 2, 0, "th", 83)(12, WorkerClassesComponent_mat_card_35_mat_table_15_td_12_Template, 2, 1, "td", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, WorkerClassesComponent_mat_card_35_mat_table_15_tr_13_Template, 1, 0, "tr", 87)(14, WorkerClassesComponent_mat_card_35_mat_table_15_tr_14_Template, 1, 0, "tr", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("dataSource", ctx_r0.workersInClass);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matHeaderRowDef", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction0"](3, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matRowDefColumns", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction0"](4, _c0));
  }
}
function WorkerClassesComponent_mat_card_35_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 79)(1, "mat-icon", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "refresh");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " Analyzing effective limits... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 81)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "analytics_off");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Click \"Load Effective Limits\" to see priority system analysis");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, worker_r14.workerClassLimit));
  }
}
function WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Not set");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, worker_r14.workerIndividualLimit));
  }
}
function WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Not set");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-expansion-panel", 97)(1, "mat-expansion-panel-header")(2, "mat-panel-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "mat-panel-description");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](6, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "mat-chip", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 99)(10, "div", 100)(11, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12, "\uD83E\uDD47 Class Limit (Priority 1)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_13_Template, 3, 3, "span", 31)(14, WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_14_Template, 2, 0, "span", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 100)(16, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17, "\uD83E\uDD48 Individual Worker Limit (Priority 2)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_18_Template, 3, 3, "span", 31)(19, WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_span_19_Template, 2, 0, "span", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "div", 100)(21, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22, "\uD83E\uDD49 Company Limit (Priority 3 - Fallback)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](25, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "div", 101)(27, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](29, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](30, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const worker_r14 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", worker_r14.workerName, " (", worker_r14.workerEmail, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" Effective: ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](6, 13, worker_r14.effectiveLimit), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("color", ctx_r0.getScopeChipColor(worker_r14.effectiveLimitScope));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", worker_r14.effectiveLimitScope, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", worker_r14.workerClassLimit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !worker_r14.workerClassLimit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", worker_r14.workerIndividualLimit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !worker_r14.workerIndividualLimit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](25, 15, worker_r14.companyLimit));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("Effective Limit: ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](29, 17, worker_r14.effectiveLimit), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"]("Source: ", worker_r14.effectiveLimitSource, " (", worker_r14.effectiveLimitScope, " level)");
  }
}
function WorkerClassesComponent_mat_card_35_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, WorkerClassesComponent_mat_card_35_div_24_mat_expansion_panel_1_Template, 33, 19, "mat-expansion-panel", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.effectiveLimitsData);
  }
}
function WorkerClassesComponent_mat_card_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-card", 69)(1, "mat-card-header")(2, "mat-card-title")(3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "group");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_card_35_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.closeWorkersView());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "close");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "mat-card-content")(10, "mat-tab-group")(11, "mat-tab", 71)(12, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, WorkerClassesComponent_mat_card_35_div_13_Template, 4, 0, "div", 73)(14, WorkerClassesComponent_mat_card_35_div_14_Template, 5, 0, "div", 74)(15, WorkerClassesComponent_mat_card_35_mat_table_15_Template, 15, 5, "mat-table", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "mat-tab", 76)(17, "div", 72)(18, "button", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_mat_card_35_Template_button_click_18_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.viewEffectiveLimits(ctx_r0.selectedClassId));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20, "refresh");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21, " Load Effective Limits ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](22, WorkerClassesComponent_mat_card_35_div_22_Template, 4, 0, "div", 73)(23, WorkerClassesComponent_mat_card_35_div_23_Template, 5, 0, "div", 74)(24, WorkerClassesComponent_mat_card_35_div_24_Template, 2, 1, "div", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" Workers in Class: ", ctx_r0.getSelectedClassName(), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.loadingWorkers);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.loadingWorkers && ctx_r0.workersInClass.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.loadingWorkers && ctx_r0.workersInClass.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r0.loadingWorkers);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.loadingWorkers);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.loadingWorkers && ctx_r0.effectiveLimitsData.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.loadingWorkers && ctx_r0.effectiveLimitsData.length > 0);
  }
}
class WorkerClassesComponent {
  constructor(workerClassService, searchService, fb, snackBar) {
    this.workerClassService = workerClassService;
    this.searchService = searchService;
    this.fb = fb;
    this.snackBar = snackBar;
    this.workerClasses = [];
    this.filteredWorkerClasses = [];
    this.displayedColumns = ['name', 'billingLimit', 'workerCount', 'actions'];
    this.showForm = false;
    this.editingWorkerClass = null;
    // Enhanced functionality
    this.selectedClassId = null;
    this.workersInClass = [];
    this.effectiveLimitsData = [];
    this.loadingWorkers = false;
    this.workersDisplayedColumns = ['name', 'email', 'individualLimit', 'effectiveLimit', 'effectiveScope'];
    // Search-related properties
    this.searchFields = [{
      key: 'name',
      label: 'Class Name',
      type: 'string'
    }, {
      key: 'billingLimit',
      label: 'Billing Limit',
      type: 'number'
    }, {
      key: 'workerCount',
      label: 'Worker Count',
      type: 'number'
    }];
    this.searchSuggestions = [];
    this.searchResult = null;
    this.searchSubscription = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subscription();
    this.workerClassForm = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      billingLimit: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.min(0.01)]]
    });
  }
  ngOnInit() {
    this.loadWorkerClasses();
  }
  loadWorkerClasses() {
    this.workerClassService.getWorkerClasses().subscribe({
      next: classes => {
        this.workerClasses = classes;
        this.filteredWorkerClasses = classes; // Initialize filtered worker classes
        console.log('Loaded worker classes:', classes);
      },
      error: error => {
        this.snackBar.open('Error loading worker classes', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading worker classes:', error);
      }
    });
  }
  openDialog() {
    this.showForm = true;
    this.editingWorkerClass = null;
    this.workerClassForm.reset();
  }
  editWorkerClass(workerClass) {
    this.showForm = true;
    this.editingWorkerClass = workerClass;
    this.workerClassForm.patchValue({
      name: workerClass.name,
      billingLimit: workerClass.billingLimit
    });
  }
  cancelForm() {
    this.showForm = false;
    this.editingWorkerClass = null;
    this.workerClassForm.reset();
  }
  saveWorkerClass() {
    if (this.workerClassForm.valid) {
      const formValue = this.workerClassForm.value;
      const workerClassData = {
        name: formValue.name,
        billingLimit: formValue.billingLimit || null
      };
      if (this.editingWorkerClass) {
        this.workerClassService.updateWorkerClass(this.editingWorkerClass.id, workerClassData).subscribe({
          next: () => {
            this.snackBar.open('Worker class updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkerClasses();
            this.cancelForm();
          },
          error: error => {
            this.snackBar.open('Error updating worker class', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating worker class:', error);
          }
        });
      } else {
        this.workerClassService.createWorkerClass(workerClassData).subscribe({
          next: () => {
            this.snackBar.open('Worker class created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkerClasses();
            this.cancelForm();
          },
          error: error => {
            this.snackBar.open('Error creating worker class', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating worker class:', error);
          }
        });
      }
    }
  }
  deleteWorkerClass(id) {
    if (confirm('Are you sure you want to delete this worker class?')) {
      this.workerClassService.deleteWorkerClass(id).subscribe({
        next: () => {
          this.snackBar.open('Worker class deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadWorkerClasses();
        },
        error: error => {
          this.snackBar.open('Error deleting worker class', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting worker class:', error);
        }
      });
    }
  }
  // Enhanced functionality methods
  viewWorkersInClass(classId) {
    this.selectedClassId = classId;
    this.loadingWorkers = true;
    this.workerClassService.getWorkersInClass(classId).subscribe({
      next: workers => {
        this.workersInClass = workers;
        this.loadingWorkers = false;
      },
      error: error => {
        this.snackBar.open('Error loading workers in class', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        this.loadingWorkers = false;
        console.error('Error loading workers in class:', error);
      }
    });
  }
  viewEffectiveLimits(classId) {
    this.selectedClassId = classId;
    this.loadingWorkers = true;
    this.workerClassService.getWorkersWithEffectiveLimits(classId).subscribe({
      next: data => {
        this.effectiveLimitsData = data;
        this.loadingWorkers = false;
      },
      error: error => {
        this.snackBar.open('Error loading effective limits', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        this.loadingWorkers = false;
        console.error('Error loading effective limits:', error);
      }
    });
  }
  getScopeChipColor(scope) {
    switch (scope) {
      case 'Class':
        return 'primary';
      case 'Worker':
        return 'accent';
      case 'Company':
        return 'warn';
      default:
        return '';
    }
  }
  closeWorkersView() {
    this.selectedClassId = null;
    this.workersInClass = [];
    this.effectiveLimitsData = [];
  }
  getSelectedClassName() {
    if (!this.selectedClassId) return '';
    const selectedClass = this.workerClasses.find(wc => wc.id === this.selectedClassId);
    return selectedClass ? selectedClass.name : '';
  }
  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }
  // Search Methods
  onSearchChange(criteria) {
    this.performSearch(criteria);
  }
  onSuggestionRequested(searchTerm) {
    this.updateSearchSuggestions(searchTerm);
  }
  performSearch(criteria) {
    const searchFieldKeys = this.searchFields.map(field => field.key);
    this.searchResult = this.searchService.performClientSearch(this.workerClasses, searchFieldKeys, criteria);
    this.filteredWorkerClasses = this.searchResult.data;
  }
  updateSearchSuggestions(searchTerm) {
    if (searchTerm.length >= 2) {
      const searchFieldKeys = this.searchFields.map(field => field.key);
      this.searchSuggestions = this.searchService.getSearchSuggestions(this.workerClasses, searchFieldKeys, searchTerm);
    } else {
      this.searchSuggestions = [];
    }
  }
  static {
    this.ɵfac = function WorkerClassesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || WorkerClassesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.WorkerClassService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.SearchService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__.MatSnackBar));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: WorkerClassesComponent,
      selectors: [["app-worker-classes"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      decls: 36,
      vars: 8,
      consts: [["noLimit", ""], [1, "worker-classes-container"], [1, "header"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["placeholder", "Search worker classes by name, billing limit...", 3, "searchChange", "suggestionRequested", "searchFields", "suggestions"], ["class", "search-results", 4, "ngIf"], [1, "data-table-card", "scale-in"], [1, "table-header"], [1, "table-title"], [1, "title-icon"], [1, "table-subtitle"], [1, "table-container"], [1, "enhanced-table", "worker-classes-table", 3, "dataSource"], ["matColumnDef", "name"], ["class", "header-cell", 4, "matHeaderCellDef"], ["class", "data-cell", 4, "matCellDef"], ["matColumnDef", "billingLimit"], ["class", "header-cell limit-header", 4, "matHeaderCellDef"], ["class", "data-cell limit-cell", 4, "matCellDef"], ["matColumnDef", "workerCount"], ["class", "header-cell count-header", 4, "matHeaderCellDef"], ["class", "data-cell count-cell", 4, "matCellDef"], ["matColumnDef", "actions"], ["class", "header-cell actions-header", 4, "matHeaderCellDef"], ["class", "data-cell actions-cell", 4, "matCellDef"], ["class", "table-header-row", 4, "matHeaderRowDef"], ["class", "table-data-row", 4, "matRowDef", "matRowDefColumns"], ["class", "form-card", 4, "ngIf"], ["class", "workers-view-card", 4, "ngIf"], [1, "search-results"], [1, "results-text"], [4, "ngIf"], [1, "header-cell"], [1, "header-content"], [1, "column-icon"], [1, "column-title"], [1, "data-cell"], [1, "cell-content", "primary-text"], [1, "header-cell", "limit-header"], [1, "data-cell", "limit-cell"], ["class", "limit-badge", 4, "ngIf", "ngIfElse"], [1, "limit-badge"], [1, "limit-icon"], [1, "limit-amount"], [1, "no-limit-badge"], [1, "no-limit-icon"], [1, "header-cell", "count-header"], [1, "data-cell", "count-cell"], [1, "count-badge"], [1, "count-icon"], [1, "count-number"], [1, "header-cell", "actions-header"], [1, "data-cell", "actions-cell"], [1, "action-buttons"], ["mat-icon-button", "", "matTooltip", "View Workers in Class", 1, "action-btn", "view-btn", 3, "click"], ["mat-icon-button", "", "matTooltip", "View Effective Limits", 1, "action-btn", "analytics-btn", 3, "click"], ["mat-icon-button", "", "matTooltip", "Edit Worker Class", 1, "action-btn", "edit-btn", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Delete Worker Class", 1, "action-btn", "delete-btn", 3, "click"], [1, "table-header-row"], [1, "table-data-row"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "name", "required", ""], ["matInput", "", "type", "number", "step", "0.01", "formControlName", "billingLimit"], [1, "form-actions"], ["type", "button", "mat-button", "", 3, "click"], ["type", "submit", "mat-raised-button", "", "color", "primary", 3, "disabled"], [1, "workers-view-card"], ["mat-icon-button", "", 1, "close-btn", 3, "click"], ["label", "Workers in Class"], [1, "tab-content"], ["class", "loading", 4, "ngIf"], ["class", "no-data", 4, "ngIf"], ["class", "workers-table", 3, "dataSource", 4, "ngIf"], ["label", "Effective Limits Analysis"], ["mat-raised-button", "", "color", "primary", 1, "refresh-btn", 3, "click", "disabled"], ["class", "effective-limits-container", 4, "ngIf"], [1, "loading"], [1, "spinning"], [1, "no-data"], [1, "workers-table", 3, "dataSource"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "email"], ["matColumnDef", "companyName"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["class", "no-limit", 4, "ngIf"], [1, "no-limit"], ["mat-header-row", ""], ["mat-row", ""], [1, "effective-limits-container"], ["class", "worker-panel", 4, "ngFor", "ngForOf"], [1, "worker-panel"], ["selected", "", 1, "scope-chip", 3, "color"], [1, "limit-details"], [1, "limit-tier"], [1, "effective-result"]],
      template: function WorkerClassesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 1)(1, "div", 2)(2, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Worker Classes");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkerClassesComponent_Template_button_click_4_listener() {
            return ctx.openDialog();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "add");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, " Add Worker Class ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "app-advanced-search", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("searchChange", function WorkerClassesComponent_Template_app_advanced_search_searchChange_8_listener($event) {
            return ctx.onSearchChange($event);
          })("suggestionRequested", function WorkerClassesComponent_Template_app_advanced_search_suggestionRequested_8_listener($event) {
            return ctx.onSuggestionRequested($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, WorkerClassesComponent_div_9_Template, 4, 3, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "mat-card", 6)(11, "mat-card-header", 7)(12, "mat-card-title", 8)(13, "mat-icon", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "engineering");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, " Worker Classes ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "mat-card-subtitle", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17, " Define worker classifications and hourly rates ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 11)(19, "mat-table", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](20, 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, WorkerClassesComponent_mat_header_cell_21_Template, 6, 0, "mat-header-cell", 14)(22, WorkerClassesComponent_mat_cell_22_Template, 3, 1, "mat-cell", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](23, 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](24, WorkerClassesComponent_mat_header_cell_24_Template, 6, 0, "mat-header-cell", 17)(25, WorkerClassesComponent_mat_cell_25_Template, 4, 2, "mat-cell", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](26, 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](27, WorkerClassesComponent_mat_header_cell_27_Template, 6, 0, "mat-header-cell", 20)(28, WorkerClassesComponent_mat_cell_28_Template, 6, 1, "mat-cell", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](29, 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](30, WorkerClassesComponent_mat_header_cell_30_Template, 6, 0, "mat-header-cell", 23)(31, WorkerClassesComponent_mat_cell_31_Template, 14, 0, "mat-cell", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](32, WorkerClassesComponent_mat_header_row_32_Template, 1, 0, "mat-header-row", 25)(33, WorkerClassesComponent_mat_row_33_Template, 1, 0, "mat-row", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](34, WorkerClassesComponent_mat_card_34_Template, 25, 6, "mat-card", 27)(35, WorkerClassesComponent_mat_card_35_Template, 25, 8, "mat-card", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("searchFields", ctx.searchFields)("suggestions", ctx.searchSuggestions);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.searchResult);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("dataSource", ctx.filteredWorkerClasses);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matHeaderRowDef", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matRowDefColumns", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.showForm);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.selectedClassId);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_6__.CurrencyPipe, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatTableModule, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatTable, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatColumnDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderRow, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatRow, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatIconButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIcon, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardModule, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardTitle, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatHint, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatError, _angular_material_input__WEBPACK_IMPORTED_MODULE_12__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_12__.MatInput, _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__.MatSnackBarModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_13__.MatTooltipModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_13__.MatTooltip, _angular_material_tabs__WEBPACK_IMPORTED_MODULE_14__.MatTabsModule, _angular_material_tabs__WEBPACK_IMPORTED_MODULE_14__.MatTab, _angular_material_tabs__WEBPACK_IMPORTED_MODULE_14__.MatTabGroup, _angular_material_chips__WEBPACK_IMPORTED_MODULE_15__.MatChipsModule, _angular_material_chips__WEBPACK_IMPORTED_MODULE_15__.MatChip, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_16__.MatExpansionModule, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_16__.MatExpansionPanel, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_16__.MatExpansionPanelHeader, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_16__.MatExpansionPanelTitle, _angular_material_expansion__WEBPACK_IMPORTED_MODULE_16__.MatExpansionPanelDescription, _shared_advanced_search_component__WEBPACK_IMPORTED_MODULE_0__.AdvancedSearchComponent],
      styles: [".worker-classes-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: var(--surface-background);\n  min-height: 100vh;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  padding: 0 4px;\n}\n\n.header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2rem;\n  font-weight: 600;\n  color: var(--primary-text);\n}\n\n\n\n.data-table-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n  margin-bottom: 24px;\n}\n\n.table-header[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--accent-amber) 0%, var(--accent-amber-dark) 100%);\n  color: white !important;\n  padding: 20px 24px 16px;\n  border-radius: var(--border-radius) var(--border-radius) 0 0;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n\n.table-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: white !important;\n  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n\n.title-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n\n.table-subtitle[_ngcontent-%COMP%] {\n  margin: 8px 0 0 40px;\n  font-size: 0.95rem;\n  opacity: 0.9;\n  color: white !important;\n}\n\n.table-container[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n\n\n\n.enhanced-table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: white;\n}\n\n.header-cell[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%) !important;\n  border-bottom: 2px solid var(--primary-dark);\n  font-weight: 600;\n  color: white !important;\n  padding: 16px 12px !important;\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n\n.header-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: white !important;\n}\n\n.column-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: rgba(255, 255, 255, 0.9) !important;\n}\n\n.column-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.875rem;\n  letter-spacing: 0.025em;\n  color: white !important;\n}\n\n.data-cell[_ngcontent-%COMP%] {\n  padding: 16px 12px !important;\n  border-bottom: 1px solid var(--neutral-100);\n  vertical-align: top;\n}\n\n.cell-content[_ngcontent-%COMP%] {\n  line-height: 1.5;\n}\n\n.primary-text[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n\n.secondary-text[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.875rem;\n}\n\n.description-text[_ngcontent-%COMP%] {\n  max-width: 300px;\n  word-wrap: break-word;\n  line-height: 1.4;\n}\n\n\n\n.limit-header[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n.limit-cell[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n.limit-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #10b981 0%, #059669 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);\n}\n\n.no-limit-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);\n}\n\n.limit-icon[_ngcontent-%COMP%], .no-limit-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.limit-amount[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n\n\n\n.count-header[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n.count-cell[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n.count-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);\n}\n\n.count-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.count-number[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n\n\n\n.actions-header[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 120px;\n}\n\n.actions-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 120px;\n}\n\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 4px;\n}\n\n.action-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  transition: all 0.2s;\n}\n\n.edit-btn[_ngcontent-%COMP%] {\n  color: #059669;\n  background: rgba(5, 150, 105, 0.1);\n}\n\n.edit-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(5, 150, 105, 0.2);\n  transform: translateY(-1px);\n}\n\n.delete-btn[_ngcontent-%COMP%] {\n  color: #dc2626;\n  background: rgba(220, 38, 38, 0.1);\n}\n\n.delete-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(220, 38, 38, 0.2);\n  transform: translateY(-1px);\n}\n\n\n\n.table-header-row[_ngcontent-%COMP%] {\n  background: var(--neutral-50);\n}\n\n.table-data-row[_ngcontent-%COMP%] {\n  transition: background-color 0.2s;\n}\n\n.table-data-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--neutral-50);\n}\n\n.table-data-row[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #fefefe;\n}\n\n\n\n.form-card[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n\n.form-row[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n  margin-top: 24px;\n  padding-top: 20px;\n  border-top: 1px solid var(--neutral-200);\n}\n\n\n\n@media (max-width: 768px) {\n  .worker-classes-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 16px;\n  }\n  .table-title[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n  .title-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n    width: 24px;\n    height: 24px;\n  }\n  .column-icon[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .description-text[_ngcontent-%COMP%] {\n    max-width: 200px;\n  }\n  .limit-badge[_ngcontent-%COMP%], .no-limit-badge[_ngcontent-%COMP%], .count-badge[_ngcontent-%COMP%] {\n    font-size: 0.875rem;\n    padding: 6px 12px;\n  }\n}\n\n\n.workers-view-card[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  position: relative;\n}\n\n.close-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}\n\n.tab-content[_ngcontent-%COMP%] {\n  padding: 20px 0;\n}\n\n.loading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: center;\n  padding: 40px;\n  color: var(--primary-color);\n}\n\n.spinning[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n\n.no-data[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px;\n  color: var(--text-secondary);\n}\n\n.no-data[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  width: 3rem;\n  height: 3rem;\n  margin-bottom: 10px;\n}\n\n.workers-table[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.no-limit[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-style: italic;\n}\n\n.refresh-btn[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.effective-limits-container[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n\n.worker-panel[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n}\n\n.scope-chip[_ngcontent-%COMP%] {\n  margin-left: 10px;\n}\n\n.limit-details[_ngcontent-%COMP%] {\n  padding: 20px 0;\n}\n\n.limit-tier[_ngcontent-%COMP%] {\n  background: #f8f9fa;\n  border-radius: 8px;\n  padding: 15px;\n  margin-bottom: 10px;\n  border-left: 4px solid var(--primary-color);\n}\n\n.limit-tier[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 8px 0;\n  color: var(--text-primary);\n  font-size: 1rem;\n}\n\n.limit-tier[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 500;\n  color: var(--primary-color);\n}\n\n.effective-result[_ngcontent-%COMP%] {\n  background: var(--gradient-primary);\n  color: white;\n  padding: 15px;\n  border-radius: 8px;\n  margin-top: 15px;\n  text-align: center;\n}\n\n.view-btn[_ngcontent-%COMP%] {\n  color: var(--primary-color);\n}\n\n.analytics-btn[_ngcontent-%COMP%] {\n  color: #ff9800;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy93b3JrZXItY2xhc3Nlcy93b3JrZXItY2xhc3Nlcy5jb21wb25lbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDRSxhQUFBO0VBQ0EscUNBQUE7RUFDQSxpQkFBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLDhCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGNBQUE7QUFBTjs7QUFHSTtFQUNFLFNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSwwQkFBQTtBQUFOOztBQUdJLHdCQUFBO0FBQ0E7RUFDRSxtQkFBQTtFQUNBLHlDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsMEZBQUE7RUFDQSx1QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNERBQUE7RUFDQSx3Q0FBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxTQUFBO0VBQ0EsdUJBQUE7RUFDQSx5Q0FBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0k7RUFDRSxvQkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLHVCQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtBQUFOOztBQUdJLDJCQUFBO0FBQ0E7RUFDRSxXQUFBO0VBQ0EsaUJBQUE7QUFBTjs7QUFHSTtFQUNFLGtHQUFBO0VBQ0EsNENBQUE7RUFDQSxnQkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSxnQkFBQTtFQUNBLE1BQUE7RUFDQSxXQUFBO0FBQU47O0FBR0k7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0VBQ0EsdUJBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLDBDQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSx1QkFBQTtBQUFOOztBQUdJO0VBQ0UsNkJBQUE7RUFDQSwyQ0FBQTtFQUNBLG1CQUFBO0FBQU47O0FBR0k7RUFDRSxnQkFBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7RUFDQSxxQkFBQTtFQUNBLGdCQUFBO0FBQU47O0FBR0ksd0JBQUE7QUFDQTtFQUNFLGtCQUFBO0FBQU47O0FBR0k7RUFDRSxrQkFBQTtBQUFOOztBQUdJO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkRBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSw2Q0FBQTtBQUFOOztBQUdJO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkRBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSw2Q0FBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7QUFBTjs7QUFHSSx3QkFBQTtBQUNBO0VBQ0Usa0JBQUE7QUFBTjs7QUFHSTtFQUNFLGtCQUFBO0FBQU47O0FBR0k7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2REFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLDZDQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJLG1CQUFBO0FBQ0E7RUFDRSxrQkFBQTtFQUNBLFlBQUE7QUFBTjs7QUFHSTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsUUFBQTtBQUFOOztBQUdJO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLG9CQUFBO0FBQU47O0FBR0k7RUFDRSxjQUFBO0VBQ0Esa0NBQUE7QUFBTjs7QUFHSTtFQUNFLGtDQUFBO0VBQ0EsMkJBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSxrQ0FBQTtBQUFOOztBQUdJO0VBQ0Usa0NBQUE7RUFDQSwyQkFBQTtBQUFOOztBQUdJLHNCQUFBO0FBQ0E7RUFDRSw2QkFBQTtBQUFOOztBQUdJO0VBQ0UsaUNBQUE7QUFBTjs7QUFHSTtFQUNFLG1DQUFBO0FBQU47O0FBR0k7RUFDRSx5QkFBQTtBQUFOOztBQUdJLGNBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSx5Q0FBQTtBQUFOOztBQUdJO0VBQ0UsbUJBQUE7QUFBTjs7QUFHSTtFQUNFLFdBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxTQUFBO0VBQ0EseUJBQUE7RUFDQSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0Esd0NBQUE7QUFBTjs7QUFHSSxzQkFBQTtBQUNBO0VBQ0U7SUFDRSxhQUFBO0VBQU47RUFHSTtJQUNFLHNCQUFBO0lBQ0EsdUJBQUE7SUFDQSxTQUFBO0VBRE47RUFJSTtJQUNFLGtCQUFBO0VBRk47RUFLSTtJQUNFLGVBQUE7SUFDQSxXQUFBO0lBQ0EsWUFBQTtFQUhOO0VBTUk7SUFDRSxhQUFBO0VBSk47RUFPSTtJQUNFLGdCQUFBO0VBTE47RUFRSTtJQUNFLG1CQUFBO0lBQ0EsaUJBQUE7RUFOTjtBQUNGO0FBU0ksd0JBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQ0Esa0JBQUE7QUFQTjs7QUFVSTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFVBQUE7QUFQTjs7QUFVSTtFQUNFLGVBQUE7QUFQTjs7QUFVSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSx1QkFBQTtFQUNBLGFBQUE7RUFDQSwyQkFBQTtBQVBOOztBQVVJO0VBQ0Usa0NBQUE7QUFQTjs7QUFVSTtFQUNFLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLDRCQUFBO0FBUE47O0FBVUk7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxtQkFBQTtBQVBOOztBQVVJO0VBQ0UsV0FBQTtBQVBOOztBQVVJO0VBQ0UsNEJBQUE7RUFDQSxrQkFBQTtBQVBOOztBQVVJO0VBQ0UsbUJBQUE7QUFQTjs7QUFVSTtFQUNFLGdCQUFBO0FBUE47O0FBVUk7RUFDRSxtQkFBQTtBQVBOOztBQVVJO0VBQ0UsaUJBQUE7QUFQTjs7QUFVSTtFQUNFLGVBQUE7QUFQTjs7QUFVSTtFQUNFLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSwyQ0FBQTtBQVBOOztBQVVJO0VBQ0UsaUJBQUE7RUFDQSwwQkFBQTtFQUNBLGVBQUE7QUFQTjs7QUFVSTtFQUNFLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSwyQkFBQTtBQVBOOztBQVVJO0VBQ0UsbUNBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQVBOOztBQVVJO0VBQ0UsMkJBQUE7QUFQTjs7QUFVSTtFQUNFLGNBQUE7QUFQTjs7QUFVSTtFQUNFO0lBQU8sdUJBQUE7RUFOWDtFQU9JO0lBQUsseUJBQUE7RUFKVDtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgLndvcmtlci1jbGFzc2VzLWNvbnRhaW5lciB7XG4gICAgICBwYWRkaW5nOiAyNHB4O1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1iYWNrZ3JvdW5kKTtcbiAgICAgIG1pbi1oZWlnaHQ6IDEwMHZoO1xuICAgIH1cblxuICAgIC5oZWFkZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBtYXJnaW4tYm90dG9tOiAyNHB4O1xuICAgICAgcGFkZGluZzogMCA0cHg7XG4gICAgfVxuXG4gICAgLmhlYWRlciBoMSB7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBmb250LXNpemU6IDJyZW07XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktdGV4dCk7XG4gICAgfVxuXG4gICAgLyogRW5oYW5jZWQgVGFibGUgQ2FyZCAqL1xuICAgIC5kYXRhLXRhYmxlLWNhcmQge1xuICAgICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gICAgfVxuXG4gICAgLnRhYmxlLWhlYWRlciB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1hY2NlbnQtYW1iZXIpIDAlLCB2YXIoLS1hY2NlbnQtYW1iZXItZGFyaykgMTAwJSk7XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICAgIHBhZGRpbmc6IDIwcHggMjRweCAxNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tYm9yZGVyLXJhZGl1cykgdmFyKC0tYm9yZGVyLXJhZGl1cykgMCAwO1xuICAgICAgYm94LXNoYWRvdzogMCAycHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgICB9XG5cbiAgICAudGFibGUtdGl0bGUge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDEycHg7XG4gICAgICBmb250LXNpemU6IDEuNXJlbTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICAgIHRleHQtc2hhZG93OiAwIDFweCAycHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICAgIH1cblxuICAgIC50aXRsZS1pY29uIHtcbiAgICAgIGZvbnQtc2l6ZTogMjhweDtcbiAgICAgIHdpZHRoOiAyOHB4O1xuICAgICAgaGVpZ2h0OiAyOHB4O1xuICAgIH1cblxuICAgIC50YWJsZS1zdWJ0aXRsZSB7XG4gICAgICBtYXJnaW46IDhweCAwIDAgNDBweDtcbiAgICAgIGZvbnQtc2l6ZTogMC45NXJlbTtcbiAgICAgIG9wYWNpdHk6IDAuOTtcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC50YWJsZS1jb250YWluZXIge1xuICAgICAgb3ZlcmZsb3cteDogYXV0bztcbiAgICB9XG5cbiAgICAvKiBFbmhhbmNlZCBUYWJsZSBTdHlsaW5nICovXG4gICAgLmVuaGFuY2VkLXRhYmxlIHtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgYmFja2dyb3VuZDogd2hpdGU7XG4gICAgfVxuXG4gICAgLmhlYWRlci1jZWxsIHtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHZhcigtLXByaW1hcnktY29sb3IpIDAlLCB2YXIoLS1wcmltYXJ5LWxpZ2h0KSAxMDAlKSAhaW1wb3J0YW50O1xuICAgICAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkIHZhcigtLXByaW1hcnktZGFyayk7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgICBwYWRkaW5nOiAxNnB4IDEycHggIWltcG9ydGFudDtcbiAgICAgIHBvc2l0aW9uOiBzdGlja3k7XG4gICAgICB0b3A6IDA7XG4gICAgICB6LWluZGV4OiAxMDtcbiAgICB9XG5cbiAgICAuaGVhZGVyLWNvbnRlbnQge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDhweDtcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgIH1cblxuICAgIC5jb2x1bW4taWNvbiB7XG4gICAgICBmb250LXNpemU6IDE4cHg7XG4gICAgICB3aWR0aDogMThweDtcbiAgICAgIGhlaWdodDogMThweDtcbiAgICAgIGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSkgIWltcG9ydGFudDtcbiAgICB9XG5cbiAgICAuY29sdW1uLXRpdGxlIHtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBmb250LXNpemU6IDAuODc1cmVtO1xuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuMDI1ZW07XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICB9XG5cbiAgICAuZGF0YS1jZWxsIHtcbiAgICAgIHBhZGRpbmc6IDE2cHggMTJweCAhaW1wb3J0YW50O1xuICAgICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHZhcigtLW5ldXRyYWwtMTAwKTtcbiAgICAgIHZlcnRpY2FsLWFsaWduOiB0b3A7XG4gICAgfVxuXG4gICAgLmNlbGwtY29udGVudCB7XG4gICAgICBsaW5lLWhlaWdodDogMS41O1xuICAgIH1cblxuICAgIC5wcmltYXJ5LXRleHQge1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGNvbG9yOiAjMWUyOTNiO1xuICAgICAgZm9udC1zaXplOiAwLjk1cmVtO1xuICAgIH1cblxuICAgIC5zZWNvbmRhcnktdGV4dCB7XG4gICAgICBjb2xvcjogIzY0NzQ4YjtcbiAgICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gICAgfVxuXG4gICAgLmRlc2NyaXB0aW9uLXRleHQge1xuICAgICAgbWF4LXdpZHRoOiAzMDBweDtcbiAgICAgIHdvcmQtd3JhcDogYnJlYWstd29yZDtcbiAgICAgIGxpbmUtaGVpZ2h0OiAxLjQ7XG4gICAgfVxuXG4gICAgLyogTGltaXQgQmFkZ2UgU3R5bGluZyAqL1xuICAgIC5saW1pdC1oZWFkZXIge1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIH1cblxuICAgIC5saW1pdC1jZWxsIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICB9XG5cbiAgICAubGltaXQtYmFkZ2Uge1xuICAgICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiA2cHg7XG4gICAgICBwYWRkaW5nOiA4cHggMTZweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMTBiOTgxIDAlLCAjMDU5NjY5IDEwMCUpO1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDE2LCAxODUsIDEyOSwgMC4yKTtcbiAgICB9XG5cbiAgICAubm8tbGltaXQtYmFkZ2Uge1xuICAgICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiA2cHg7XG4gICAgICBwYWRkaW5nOiA4cHggMTZweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjM2NmYxIDAlLCAjNGY0NmU1IDEwMCUpO1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDk5LCAxMDIsIDI0MSwgMC4yKTtcbiAgICB9XG5cbiAgICAubGltaXQtaWNvbiwgLm5vLWxpbWl0LWljb24ge1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgd2lkdGg6IDE2cHg7XG4gICAgICBoZWlnaHQ6IDE2cHg7XG4gICAgfVxuXG4gICAgLmxpbWl0LWFtb3VudCB7XG4gICAgICBmb250LXNpemU6IDFyZW07XG4gICAgICBmb250LXdlaWdodDogNzAwO1xuICAgIH1cblxuICAgIC8qIENvdW50IEJhZGdlIFN0eWxpbmcgKi9cbiAgICAuY291bnQtaGVhZGVyIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICB9XG5cbiAgICAuY291bnQtY2VsbCB7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgfVxuXG4gICAgLmNvdW50LWJhZGdlIHtcbiAgICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIGdhcDogNnB4O1xuICAgICAgcGFkZGluZzogOHB4IDE2cHg7XG4gICAgICBib3JkZXItcmFkaXVzOiAyNHB4O1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1OWUwYiAwJSwgI2Q5NzcwNiAxMDAlKTtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBib3gtc2hhZG93OiAwIDJweCA0cHggcmdiYSgyNDUsIDE1OCwgMTEsIDAuMik7XG4gICAgfVxuXG4gICAgLmNvdW50LWljb24ge1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgd2lkdGg6IDE2cHg7XG4gICAgICBoZWlnaHQ6IDE2cHg7XG4gICAgfVxuXG4gICAgLmNvdW50LW51bWJlciB7XG4gICAgICBmb250LXNpemU6IDFyZW07XG4gICAgICBmb250LXdlaWdodDogNzAwO1xuICAgIH1cblxuICAgIC8qIEFjdGlvbiBCdXR0b25zICovXG4gICAgLmFjdGlvbnMtaGVhZGVyIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIHdpZHRoOiAxMjBweDtcbiAgICB9XG5cbiAgICAuYWN0aW9ucy1jZWxsIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIHdpZHRoOiAxMjBweDtcbiAgICB9XG5cbiAgICAuYWN0aW9uLWJ1dHRvbnMge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgZ2FwOiA0cHg7XG4gICAgfVxuXG4gICAgLmFjdGlvbi1idG4ge1xuICAgICAgd2lkdGg6IDM2cHg7XG4gICAgICBoZWlnaHQ6IDM2cHg7XG4gICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC4ycztcbiAgICB9XG5cbiAgICAuZWRpdC1idG4ge1xuICAgICAgY29sb3I6ICMwNTk2Njk7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDUsIDE1MCwgMTA1LCAwLjEpO1xuICAgIH1cblxuICAgIC5lZGl0LWJ0bjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDUsIDE1MCwgMTA1LCAwLjIpO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xcHgpO1xuICAgIH1cblxuICAgIC5kZWxldGUtYnRuIHtcbiAgICAgIGNvbG9yOiAjZGMyNjI2O1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgyMjAsIDM4LCAzOCwgMC4xKTtcbiAgICB9XG5cbiAgICAuZGVsZXRlLWJ0bjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDIyMCwgMzgsIDM4LCAwLjIpO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xcHgpO1xuICAgIH1cblxuICAgIC8qIFRhYmxlIFJvdyBTdHlsaW5nICovXG4gICAgLnRhYmxlLWhlYWRlci1yb3cge1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0tbmV1dHJhbC01MCk7XG4gICAgfVxuXG4gICAgLnRhYmxlLWRhdGEtcm93IHtcbiAgICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4ycztcbiAgICB9XG5cbiAgICAudGFibGUtZGF0YS1yb3c6aG92ZXIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tbmV1dHJhbC01MCk7XG4gICAgfVxuXG4gICAgLnRhYmxlLWRhdGEtcm93Om50aC1jaGlsZChldmVuKSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmVmZWZlO1xuICAgIH1cblxuICAgIC8qIEZvcm0gQ2FyZCAqL1xuICAgIC5mb3JtLWNhcmQge1xuICAgICAgbWFyZ2luLXRvcDogMjRweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gICAgICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgICB9XG5cbiAgICAuZm9ybS1yb3cge1xuICAgICAgbWFyZ2luLWJvdHRvbTogMTZweDtcbiAgICB9XG5cbiAgICAuZm9ybS1yb3cgbWF0LWZvcm0tZmllbGQge1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgfVxuXG4gICAgLmZvcm0tYWN0aW9ucyB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZ2FwOiAxMnB4O1xuICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICAgIG1hcmdpbi10b3A6IDI0cHg7XG4gICAgICBwYWRkaW5nLXRvcDogMjBweDtcbiAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1uZXV0cmFsLTIwMCk7XG4gICAgfVxuXG4gICAgLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbiAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgICAgIC53b3JrZXItY2xhc3Nlcy1jb250YWluZXIge1xuICAgICAgICBwYWRkaW5nOiAxNnB4O1xuICAgICAgfVxuXG4gICAgICAuaGVhZGVyIHtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gICAgICAgIGdhcDogMTZweDtcbiAgICAgIH1cblxuICAgICAgLnRhYmxlLXRpdGxlIHtcbiAgICAgICAgZm9udC1zaXplOiAxLjI1cmVtO1xuICAgICAgfVxuXG4gICAgICAudGl0bGUtaWNvbiB7XG4gICAgICAgIGZvbnQtc2l6ZTogMjRweDtcbiAgICAgICAgd2lkdGg6IDI0cHg7XG4gICAgICAgIGhlaWdodDogMjRweDtcbiAgICAgIH1cblxuICAgICAgLmNvbHVtbi1pY29uIHtcbiAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgIH1cblxuICAgICAgLmRlc2NyaXB0aW9uLXRleHQge1xuICAgICAgICBtYXgtd2lkdGg6IDIwMHB4O1xuICAgICAgfVxuXG4gICAgICAubGltaXQtYmFkZ2UsIC5uby1saW1pdC1iYWRnZSwgLmNvdW50LWJhZGdlIHtcbiAgICAgICAgZm9udC1zaXplOiAwLjg3NXJlbTtcbiAgICAgICAgcGFkZGluZzogNnB4IDEycHg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLyogV29ya2VycyBWaWV3IFN0eWxlcyAqL1xuICAgIC53b3JrZXJzLXZpZXctY2FyZCB7XG4gICAgICBtYXJnaW4tdG9wOiAyMHB4O1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIH1cblxuICAgIC5jbG9zZS1idG4ge1xuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgdG9wOiA4cHg7XG4gICAgICByaWdodDogOHB4O1xuICAgIH1cblxuICAgIC50YWItY29udGVudCB7XG4gICAgICBwYWRkaW5nOiAyMHB4IDA7XG4gICAgfVxuXG4gICAgLmxvYWRpbmcge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDEwcHg7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICAgIHBhZGRpbmc6IDQwcHg7XG4gICAgICBjb2xvcjogdmFyKC0tcHJpbWFyeS1jb2xvcik7XG4gICAgfVxuXG4gICAgLnNwaW5uaW5nIHtcbiAgICAgIGFuaW1hdGlvbjogc3BpbiAxcyBsaW5lYXIgaW5maW5pdGU7XG4gICAgfVxuXG4gICAgLm5vLWRhdGEge1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgcGFkZGluZzogNDBweDtcbiAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LXNlY29uZGFyeSk7XG4gICAgfVxuXG4gICAgLm5vLWRhdGEgbWF0LWljb24ge1xuICAgICAgZm9udC1zaXplOiAzcmVtO1xuICAgICAgd2lkdGg6IDNyZW07XG4gICAgICBoZWlnaHQ6IDNyZW07XG4gICAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICAgIH1cblxuICAgIC53b3JrZXJzLXRhYmxlIHtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgIH1cblxuICAgIC5uby1saW1pdCB7XG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1zZWNvbmRhcnkpO1xuICAgICAgZm9udC1zdHlsZTogaXRhbGljO1xuICAgIH1cblxuICAgIC5yZWZyZXNoLWJ0biB7XG4gICAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuICAgIH1cblxuICAgIC5lZmZlY3RpdmUtbGltaXRzLWNvbnRhaW5lciB7XG4gICAgICBtYXJnaW4tdG9wOiAyMHB4O1xuICAgIH1cblxuICAgIC53b3JrZXItcGFuZWwge1xuICAgICAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgICB9XG5cbiAgICAuc2NvcGUtY2hpcCB7XG4gICAgICBtYXJnaW4tbGVmdDogMTBweDtcbiAgICB9XG5cbiAgICAubGltaXQtZGV0YWlscyB7XG4gICAgICBwYWRkaW5nOiAyMHB4IDA7XG4gICAgfVxuXG4gICAgLmxpbWl0LXRpZXIge1xuICAgICAgYmFja2dyb3VuZDogI2Y4ZjlmYTtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICAgIHBhZGRpbmc6IDE1cHg7XG4gICAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuICAgICAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCB2YXIoLS1wcmltYXJ5LWNvbG9yKTtcbiAgICB9XG5cbiAgICAubGltaXQtdGllciBoNCB7XG4gICAgICBtYXJnaW46IDAgMCA4cHggMDtcbiAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LXByaW1hcnkpO1xuICAgICAgZm9udC1zaXplOiAxcmVtO1xuICAgIH1cblxuICAgIC5saW1pdC10aWVyIHNwYW4ge1xuICAgICAgZm9udC1zaXplOiAxLjFyZW07XG4gICAgICBmb250LXdlaWdodDogNTAwO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktY29sb3IpO1xuICAgIH1cblxuICAgIC5lZmZlY3RpdmUtcmVzdWx0IHtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLWdyYWRpZW50LXByaW1hcnkpO1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgcGFkZGluZzogMTVweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgICAgIG1hcmdpbi10b3A6IDE1cHg7XG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgfVxuXG4gICAgLnZpZXctYnRuIHtcbiAgICAgIGNvbG9yOiB2YXIoLS1wcmltYXJ5LWNvbG9yKTtcbiAgICB9XG5cbiAgICAuYW5hbHl0aWNzLWJ0biB7XG4gICAgICBjb2xvcjogI2ZmOTgwMDtcbiAgICB9XG5cbiAgICBAa2V5ZnJhbWVzIHNwaW4ge1xuICAgICAgZnJvbSB7IHRyYW5zZm9ybTogcm90YXRlKDBkZWcpOyB9XG4gICAgICB0byB7IHRyYW5zZm9ybTogcm90YXRlKDM2MGRlZyk7IH1cbiAgICB9XG4gICJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 6345:
/*!*********************************************************!*\
  !*** ./src/app/components/workers/workers.component.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkersComponent: () => (/* binding */ WorkersComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/table */ 7697);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/form-field */ 4950);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/select */ 5175);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/tooltip */ 640);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 2510);
/* harmony import */ var _shared_advanced_search_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../shared/advanced-search.component */ 1233);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services */ 8379);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/core */ 4646);



























function WorkersComponent_div_9_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("(filtered from ", ctx_r0.workers.length, " total)");
  }
}
function WorkersComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 26)(1, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, WorkersComponent_div_9_span_3_Template, 2, 1, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", ctx_r0.searchResult.data.length, " of ", ctx_r0.searchResult.totalCount, " workers ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.searchResult.data.length !== ctx_r0.workers.length);
  }
}
function WorkersComponent_mat_header_cell_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 29)(1, "div", 30)(2, "mat-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "person");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Full Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkersComponent_mat_cell_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 33)(1, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const worker_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", worker_r2.name, " ");
  }
}
function WorkersComponent_mat_header_cell_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 29)(1, "div", 30)(2, "mat-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Email Address");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkersComponent_mat_cell_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 33)(1, "div", 35)(2, "a", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const worker_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate1"]("href", "mailto:", worker_r3.email, "", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", worker_r3.email, " ");
  }
}
function WorkersComponent_mat_header_cell_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 29)(1, "div", 30)(2, "mat-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "attach_money");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Billing Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkersComponent_mat_cell_28_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 38)(1, "mat-icon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const worker_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("$", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](5, 1, worker_r4.billingLimit, "1.2-2"), "");
  }
}
function WorkersComponent_mat_cell_28_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 41)(1, "mat-icon", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "all_inclusive");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "No Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function WorkersComponent_mat_cell_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, WorkersComponent_mat_cell_28_div_1_Template, 6, 4, "div", 37)(2, WorkersComponent_mat_cell_28_ng_template_2_Template, 5, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const worker_r4 = ctx.$implicit;
    const noLimit_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", worker_r4.billingLimit)("ngIfElse", noLimit_r5);
  }
}
function WorkersComponent_mat_header_cell_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 29)(1, "div", 30)(2, "mat-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "business");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Company");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkersComponent_mat_cell_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 33)(1, "div", 43)(2, "mat-icon", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "business_center");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const worker_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", worker_r6.companyName, " ");
  }
}
function WorkersComponent_mat_header_cell_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 29)(1, "div", 30)(2, "mat-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "work");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Worker Class");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkersComponent_mat_cell_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 33)(1, "div", 45)(2, "mat-icon", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "engineering");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const worker_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", worker_r7.workerClassName, " ");
  }
}
function WorkersComponent_mat_header_cell_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-header-cell", 46)(1, "div", 30)(2, "mat-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
}
function WorkersComponent_mat_cell_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-cell", 47)(1, "div", 48)(2, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkersComponent_mat_cell_37_Template_button_click_2_listener() {
      const worker_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.editWorker(worker_r9));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "edit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkersComponent_mat_cell_37_Template_button_click_5_listener() {
      const worker_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.deleteWorker(worker_r9.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "delete");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
}
function WorkersComponent_mat_header_row_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "mat-header-row", 51);
  }
}
function WorkersComponent_mat_row_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "mat-row", 52);
  }
}
function WorkersComponent_mat_card_40_mat_error_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Name is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkersComponent_mat_card_40_mat_error_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Email is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkersComponent_mat_card_40_mat_error_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Please enter a valid email ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkersComponent_mat_card_40_mat_error_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Billing limit must be greater than 0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkersComponent_mat_card_40_mat_option_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-option", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const company_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", company_r11.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", company_r11.name, " ");
  }
}
function WorkersComponent_mat_card_40_mat_error_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Company is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function WorkersComponent_mat_card_40_mat_option_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-option", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const workerClass_r12 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", workerClass_r12.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", workerClass_r12.name, " ");
  }
}
function WorkersComponent_mat_card_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "mat-card", 53)(1, "mat-card-header")(2, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "mat-card-content")(5, "form", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function WorkersComponent_mat_card_40_Template_form_ngSubmit_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r10);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.saveWorker());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 55)(7, "mat-form-field", 56)(8, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "Full Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "input", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, WorkersComponent_mat_card_40_mat_error_11_Template, 2, 0, "mat-error", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "mat-form-field", 56)(13, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](15, "input", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, WorkersComponent_mat_card_40_mat_error_16_Template, 2, 0, "mat-error", 28)(17, WorkersComponent_mat_card_40_mat_error_17_Template, 2, 0, "mat-error", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 55)(19, "mat-form-field", 56)(20, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21, "Billing Limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](22, "input", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24, "Leave empty for no limit");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](25, WorkersComponent_mat_card_40_mat_error_25_Template, 2, 0, "mat-error", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "div", 55)(27, "mat-form-field", 56)(28, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](29, "Company");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "mat-select", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](31, WorkersComponent_mat_card_40_mat_option_31_Template, 2, 2, "mat-option", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](32, WorkersComponent_mat_card_40_mat_error_32_Template, 2, 0, "mat-error", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "mat-form-field", 56)(34, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](35, "Worker Class");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](36, "mat-select", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](37, WorkersComponent_mat_card_40_mat_option_37_Template, 2, 2, "mat-option", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](38, "div", 63)(39, "button", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkersComponent_mat_card_40_Template_button_click_39_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r10);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.cancelForm());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](40, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](41, "button", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.editingWorker ? "Edit Worker" : "Add New Worker");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx_r0.workerForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_3_0 = ctx_r0.workerForm.get("name")) == null ? null : tmp_3_0.hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_4_0 = ctx_r0.workerForm.get("email")) == null ? null : tmp_4_0.hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_5_0 = ctx_r0.workerForm.get("email")) == null ? null : tmp_5_0.hasError("email"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_6_0 = ctx_r0.workerForm.get("billingLimit")) == null ? null : tmp_6_0.hasError("min"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.companies);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (tmp_8_0 = ctx_r0.workerForm.get("companyId")) == null ? null : tmp_8_0.hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.workerClasses);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r0.workerForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r0.editingWorker ? "Update" : "Save", " ");
  }
}
class WorkersComponent {
  constructor(workerService, companyService, workerClassService, searchService, fb, snackBar) {
    this.workerService = workerService;
    this.companyService = companyService;
    this.workerClassService = workerClassService;
    this.searchService = searchService;
    this.fb = fb;
    this.snackBar = snackBar;
    this.workers = [];
    this.filteredWorkers = [];
    this.companies = [];
    this.workerClasses = [];
    this.displayedColumns = ['name', 'email', 'phone', 'company', 'workerClass', 'actions'];
    this.showForm = false;
    this.editingWorker = null;
    // Search-related properties
    this.searchFields = [{
      key: 'name',
      label: 'Name',
      type: 'string'
    }, {
      key: 'email',
      label: 'Email',
      type: 'string'
    }, {
      key: 'companyName',
      label: 'Company',
      type: 'string'
    }, {
      key: 'workerClassName',
      label: 'Worker Class',
      type: 'string'
    }, {
      key: 'billingLimit',
      label: 'Billing Limit',
      type: 'number'
    }];
    this.searchSuggestions = [];
    this.searchResult = null;
    this.searchSubscription = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subscription();
    this.workerForm = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.email]],
      billingLimit: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.min(0.01)]],
      companyId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      workerClassId: ['']
    });
  }
  ngOnInit() {
    this.loadWorkers();
    this.loadCompanies();
    this.loadWorkerClasses();
  }
  loadWorkers() {
    this.workerService.getWorkers().subscribe({
      next: workers => {
        this.workers = workers;
        this.filteredWorkers = workers; // Initialize filtered workers
        console.log('Loaded workers:', workers);
      },
      error: error => {
        this.snackBar.open('Error loading workers', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading workers:', error);
      }
    });
  }
  loadCompanies() {
    this.companyService.getCompanies().subscribe({
      next: companies => {
        this.companies = companies;
      },
      error: error => {
        console.error('Error loading companies:', error);
      }
    });
  }
  loadWorkerClasses() {
    this.workerClassService.getWorkerClasses().subscribe({
      next: workerClasses => {
        this.workerClasses = workerClasses;
      },
      error: error => {
        console.error('Error loading worker classes:', error);
      }
    });
  }
  openDialog() {
    this.showForm = true;
    this.editingWorker = null;
    this.workerForm.reset();
  }
  editWorker(worker) {
    this.showForm = true;
    this.editingWorker = worker;
    this.workerForm.patchValue({
      name: worker.name,
      email: worker.email,
      billingLimit: worker.billingLimit,
      companyId: worker.companyId,
      workerClassId: worker.workerClassId
    });
  }
  cancelForm() {
    this.showForm = false;
    this.editingWorker = null;
    this.workerForm.reset();
  }
  saveWorker() {
    if (this.workerForm.valid) {
      const formValue = this.workerForm.value;
      const workerData = {
        name: formValue.name,
        email: formValue.email,
        billingLimit: formValue.billingLimit || null,
        companyId: formValue.companyId,
        workerClassId: formValue.workerClassId || null
      };
      if (this.editingWorker) {
        this.workerService.updateWorker(this.editingWorker.id, workerData).subscribe({
          next: () => {
            this.snackBar.open('Worker updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkers();
            this.cancelForm();
          },
          error: error => {
            this.snackBar.open('Error updating worker', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating worker:', error);
          }
        });
      } else {
        this.workerService.createWorker(workerData).subscribe({
          next: () => {
            this.snackBar.open('Worker created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkers();
            this.cancelForm();
          },
          error: error => {
            this.snackBar.open('Error creating worker', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating worker:', error);
          }
        });
      }
    }
  }
  deleteWorker(id) {
    if (confirm('Are you sure you want to delete this worker?')) {
      this.workerService.deleteWorker(id).subscribe({
        next: () => {
          this.snackBar.open('Worker deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadWorkers();
        },
        error: error => {
          this.snackBar.open('Error deleting worker', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting worker:', error);
        }
      });
    }
  }
  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }
  // Search Methods
  onSearchChange(criteria) {
    this.performSearch(criteria);
  }
  onSuggestionRequested(searchTerm) {
    this.updateSearchSuggestions(searchTerm);
  }
  performSearch(criteria) {
    const searchFieldKeys = this.searchFields.map(field => field.key);
    this.searchResult = this.searchService.performClientSearch(this.workers, searchFieldKeys, criteria);
    this.filteredWorkers = this.searchResult.data;
  }
  updateSearchSuggestions(searchTerm) {
    if (searchTerm.length >= 2) {
      const searchFieldKeys = this.searchFields.map(field => field.key);
      this.searchSuggestions = this.searchService.getSearchSuggestions(this.workers, searchFieldKeys, searchTerm);
    } else {
      this.searchSuggestions = [];
    }
  }
  static {
    this.ɵfac = function WorkersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || WorkersComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.WorkerService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.CompanyService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.WorkerClassService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services__WEBPACK_IMPORTED_MODULE_1__.SearchService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__.MatSnackBar));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: WorkersComponent,
      selectors: [["app-workers"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      decls: 41,
      vars: 7,
      consts: [["noLimit", ""], [1, "workers-container"], [1, "header"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["placeholder", "Search workers by name, email, company...", 3, "searchChange", "suggestionRequested", "searchFields", "suggestions"], ["class", "search-results", 4, "ngIf"], [1, "data-table-card", "scale-in"], [1, "table-header"], [1, "table-title"], [1, "title-icon"], [1, "table-subtitle"], [1, "table-container"], [1, "enhanced-table", "workers-table", 3, "dataSource"], ["matColumnDef", "name"], ["class", "header-cell", 4, "matHeaderCellDef"], ["class", "data-cell", 4, "matCellDef"], ["matColumnDef", "email"], ["matColumnDef", "phone"], ["matColumnDef", "company"], ["matColumnDef", "workerClass"], ["matColumnDef", "actions"], ["class", "header-cell actions-header", 4, "matHeaderCellDef"], ["class", "data-cell actions-cell", 4, "matCellDef"], ["class", "table-header-row", 4, "matHeaderRowDef"], ["class", "table-data-row", 4, "matRowDef", "matRowDefColumns"], ["class", "form-card", 4, "ngIf"], [1, "search-results"], [1, "results-text"], [4, "ngIf"], [1, "header-cell"], [1, "header-content"], [1, "column-icon"], [1, "column-title"], [1, "data-cell"], [1, "cell-content", "primary-text"], [1, "cell-content"], [1, "contact-link", 3, "href"], ["class", "limit-badge", 4, "ngIf", "ngIfElse"], [1, "limit-badge"], [1, "limit-icon"], [1, "limit-amount"], [1, "no-limit-badge"], [1, "no-limit-icon"], [1, "cell-content", "company-badge"], [1, "badge-icon"], [1, "cell-content", "class-badge"], [1, "header-cell", "actions-header"], [1, "data-cell", "actions-cell"], [1, "action-buttons"], ["mat-icon-button", "", "matTooltip", "Edit Worker", 1, "action-btn", "edit-btn", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Delete Worker", 1, "action-btn", "delete-btn", 3, "click"], [1, "table-header-row"], [1, "table-data-row"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "name", "required", ""], ["matInput", "", "type", "email", "formControlName", "email", "required", ""], ["matInput", "", "type", "number", "step", "0.01", "formControlName", "billingLimit"], ["formControlName", "companyId", "required", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "workerClassId"], [1, "form-actions"], ["type", "button", "mat-button", "", 3, "click"], ["type", "submit", "mat-raised-button", "", "color", "primary", 3, "disabled"], [3, "value"]],
      template: function WorkersComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 1)(1, "div", 2)(2, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Workers");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function WorkersComponent_Template_button_click_4_listener() {
            return ctx.openDialog();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "mat-icon");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "add");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, " Add Worker ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "app-advanced-search", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("searchChange", function WorkersComponent_Template_app_advanced_search_searchChange_8_listener($event) {
            return ctx.onSearchChange($event);
          })("suggestionRequested", function WorkersComponent_Template_app_advanced_search_suggestionRequested_8_listener($event) {
            return ctx.onSuggestionRequested($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, WorkersComponent_div_9_Template, 4, 3, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "mat-card", 6)(11, "mat-card-header", 7)(12, "mat-card-title", 8)(13, "mat-icon", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "people");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, " Workers Management ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "mat-card-subtitle", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17, " Manage your workforce and employee information ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 11)(19, "mat-table", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](20, 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, WorkersComponent_mat_header_cell_21_Template, 6, 0, "mat-header-cell", 14)(22, WorkersComponent_mat_cell_22_Template, 3, 1, "mat-cell", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](23, 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](24, WorkersComponent_mat_header_cell_24_Template, 6, 0, "mat-header-cell", 14)(25, WorkersComponent_mat_cell_25_Template, 4, 3, "mat-cell", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](26, 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](27, WorkersComponent_mat_header_cell_27_Template, 6, 0, "mat-header-cell", 14)(28, WorkersComponent_mat_cell_28_Template, 4, 2, "mat-cell", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](29, 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](30, WorkersComponent_mat_header_cell_30_Template, 6, 0, "mat-header-cell", 14)(31, WorkersComponent_mat_cell_31_Template, 5, 1, "mat-cell", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](32, 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](33, WorkersComponent_mat_header_cell_33_Template, 6, 0, "mat-header-cell", 14)(34, WorkersComponent_mat_cell_34_Template, 5, 1, "mat-cell", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](35, 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](36, WorkersComponent_mat_header_cell_36_Template, 6, 0, "mat-header-cell", 21)(37, WorkersComponent_mat_cell_37_Template, 8, 0, "mat-cell", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](38, WorkersComponent_mat_header_row_38_Template, 1, 0, "mat-header-row", 23)(39, WorkersComponent_mat_row_39_Template, 1, 0, "mat-row", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](40, WorkersComponent_mat_card_40_Template, 43, 11, "mat-card", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("searchFields", ctx.searchFields)("suggestions", ctx.searchSuggestions);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.searchResult);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("dataSource", ctx.filteredWorkers);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matHeaderRowDef", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("matRowDefColumns", ctx.displayedColumns);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.showForm);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.DecimalPipe, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatTableModule, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatTable, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatColumnDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatHeaderRow, _angular_material_table__WEBPACK_IMPORTED_MODULE_7__.MatRow, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_8__.MatIconButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__.MatIcon, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardModule, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_10__.MatCardTitle, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatHint, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_11__.MatError, _angular_material_input__WEBPACK_IMPORTED_MODULE_12__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_12__.MatInput, _angular_material_select__WEBPACK_IMPORTED_MODULE_13__.MatSelectModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_13__.MatSelect, _angular_material_core__WEBPACK_IMPORTED_MODULE_14__.MatOption, _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_5__.MatSnackBarModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_15__.MatTooltipModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_15__.MatTooltip, _shared_advanced_search_component__WEBPACK_IMPORTED_MODULE_0__.AdvancedSearchComponent],
      styles: [".workers-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  background: var(--surface-background);\n  min-height: 100vh;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 24px;\n  padding: 0 4px;\n}\n\n.header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2rem;\n  font-weight: 600;\n  color: var(--primary-text);\n}\n\n\n\n.data-table-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n  margin-bottom: 24px;\n}\n\n.table-header[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--accent-emerald) 0%, var(--accent-emerald-dark) 100%);\n  color: white !important;\n  padding: 20px 24px 16px;\n  border-radius: var(--border-radius) var(--border-radius) 0 0;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n\n.table-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: white !important;\n  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n}\n\n.title-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  width: 28px;\n  height: 28px;\n}\n\n.table-subtitle[_ngcontent-%COMP%] {\n  margin: 8px 0 0 40px;\n  font-size: 0.95rem;\n  opacity: 0.9;\n  color: white !important;\n}\n\n.table-container[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n\n\n\n.enhanced-table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: white;\n}\n\n.header-cell[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%) !important;\n  border-bottom: 2px solid var(--primary-dark);\n  font-weight: 600;\n  color: white !important;\n  padding: 16px 12px !important;\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n\n.header-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: white !important;\n}\n\n.column-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: rgba(255, 255, 255, 0.9) !important;\n}\n\n.column-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.875rem;\n  letter-spacing: 0.025em;\n  color: white !important;\n}\n\n.data-cell[_ngcontent-%COMP%] {\n  padding: 16px 12px !important;\n  border-bottom: 1px solid var(--neutral-100);\n  vertical-align: top;\n}\n\n.cell-content[_ngcontent-%COMP%] {\n  line-height: 1.5;\n}\n\n.primary-text[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n  font-size: 0.95rem;\n}\n\n.contact-link[_ngcontent-%COMP%] {\n  color: #3b82f6;\n  text-decoration: none;\n  transition: color 0.2s;\n  font-size: 0.875rem;\n}\n\n.contact-link[_ngcontent-%COMP%]:hover {\n  color: #1d4ed8;\n  text-decoration: underline;\n}\n\n\n\n.limit-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #10b981 0%, #059669 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);\n}\n\n.no-limit-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 16px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);\n}\n\n.limit-icon[_ngcontent-%COMP%], .no-limit-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.limit-amount[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n}\n\n\n\n.company-badge[_ngcontent-%COMP%], .class-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 12px;\n  border-radius: 20px;\n  font-size: 0.75rem;\n  font-weight: 500;\n  background: #f1f5f9;\n  color: #475569;\n  border: 1px solid #e2e8f0;\n}\n\n.company-badge[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  color: #1d4ed8;\n  border-color: rgba(59, 130, 246, 0.2);\n}\n\n.class-badge[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #047857;\n  border-color: rgba(16, 185, 129, 0.2);\n}\n\n.badge-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n}\n\n\n\n.actions-header[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 120px;\n}\n\n.actions-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  width: 120px;\n}\n\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 4px;\n}\n\n.action-btn[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 8px;\n  transition: all 0.2s;\n}\n\n.edit-btn[_ngcontent-%COMP%] {\n  color: #059669;\n  background: rgba(5, 150, 105, 0.1);\n}\n\n.edit-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(5, 150, 105, 0.2);\n  transform: translateY(-1px);\n}\n\n.delete-btn[_ngcontent-%COMP%] {\n  color: #dc2626;\n  background: rgba(220, 38, 38, 0.1);\n}\n\n.delete-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(220, 38, 38, 0.2);\n  transform: translateY(-1px);\n}\n\n\n\n.table-header-row[_ngcontent-%COMP%] {\n  background: var(--neutral-50);\n}\n\n.table-data-row[_ngcontent-%COMP%] {\n  transition: background-color 0.2s;\n}\n\n.table-data-row[_ngcontent-%COMP%]:hover {\n  background-color: var(--neutral-50);\n}\n\n.table-data-row[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #fefefe;\n}\n\n\n\n.form-card[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n  margin-top: 24px;\n  padding-top: 20px;\n  border-top: 1px solid var(--neutral-200);\n}\n\n\n\n@media (max-width: 768px) {\n  .workers-container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 16px;\n  }\n  .table-title[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n  .title-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n    width: 24px;\n    height: 24px;\n  }\n  .column-icon[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .form-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 0;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy93b3JrZXJzL3dvcmtlcnMuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0UsYUFBQTtFQUNBLHFDQUFBO0VBQ0EsaUJBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0FBQU47O0FBR0k7RUFDRSxTQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsMEJBQUE7QUFBTjs7QUFHSSx3QkFBQTtBQUNBO0VBQ0UsbUJBQUE7RUFDQSx5Q0FBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7QUFBTjs7QUFHSTtFQUNFLDhGQUFBO0VBQ0EsdUJBQUE7RUFDQSx1QkFBQTtFQUNBLDREQUFBO0VBQ0Esd0NBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsU0FBQTtFQUNBLHVCQUFBO0VBQ0EseUNBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtBQUFOOztBQUdJO0VBQ0Usb0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSx1QkFBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7QUFBTjs7QUFHSSwyQkFBQTtBQUNBO0VBQ0UsV0FBQTtFQUNBLGlCQUFBO0FBQU47O0FBR0k7RUFDRSxrR0FBQTtFQUNBLDRDQUFBO0VBQ0EsZ0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsV0FBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLHVCQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSwwQ0FBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsdUJBQUE7QUFBTjs7QUFHSTtFQUNFLDZCQUFBO0VBQ0EsMkNBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsZ0JBQUE7QUFBTjs7QUFHSTtFQUNFLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0FBQU47O0FBR0k7RUFDRSxjQUFBO0VBQ0EscUJBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0FBQU47O0FBR0k7RUFDRSxjQUFBO0VBQ0EsMEJBQUE7QUFBTjs7QUFHSSx3QkFBQTtBQUNBO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkRBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSw2Q0FBQTtBQUFOOztBQUdJO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkRBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSw2Q0FBQTtBQUFOOztBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0FBQU47O0FBR0k7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7QUFBTjs7QUFHSSxrQkFBQTtBQUNBO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0EsY0FBQTtFQUNBLHlCQUFBO0FBQU47O0FBR0k7RUFDRSxtQ0FBQTtFQUNBLGNBQUE7RUFDQSxxQ0FBQTtBQUFOOztBQUdJO0VBQ0UsbUNBQUE7RUFDQSxjQUFBO0VBQ0EscUNBQUE7QUFBTjs7QUFHSTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtBQUFOOztBQUdJLG1CQUFBO0FBQ0E7RUFDRSxrQkFBQTtFQUNBLFlBQUE7QUFBTjs7QUFHSTtFQUNFLGtCQUFBO0VBQ0EsWUFBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsUUFBQTtBQUFOOztBQUdJO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLG9CQUFBO0FBQU47O0FBR0k7RUFDRSxjQUFBO0VBQ0Esa0NBQUE7QUFBTjs7QUFHSTtFQUNFLGtDQUFBO0VBQ0EsMkJBQUE7QUFBTjs7QUFHSTtFQUNFLGNBQUE7RUFDQSxrQ0FBQTtBQUFOOztBQUdJO0VBQ0Usa0NBQUE7RUFDQSwyQkFBQTtBQUFOOztBQUdJLHNCQUFBO0FBQ0E7RUFDRSw2QkFBQTtBQUFOOztBQUdJO0VBQ0UsaUNBQUE7QUFBTjs7QUFHSTtFQUNFLG1DQUFBO0FBQU47O0FBR0k7RUFDRSx5QkFBQTtBQUFOOztBQUdJLGNBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSx5Q0FBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtBQUFOOztBQUdJO0VBQ0UsT0FBQTtBQUFOOztBQUdJO0VBQ0UsYUFBQTtFQUNBLFNBQUE7RUFDQSx5QkFBQTtFQUNBLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSx3Q0FBQTtBQUFOOztBQUdJLHNCQUFBO0FBQ0E7RUFDRTtJQUNFLGFBQUE7RUFBTjtFQUdJO0lBQ0Usc0JBQUE7SUFDQSx1QkFBQTtJQUNBLFNBQUE7RUFETjtFQUlJO0lBQ0Usa0JBQUE7RUFGTjtFQUtJO0lBQ0UsZUFBQTtJQUNBLFdBQUE7SUFDQSxZQUFBO0VBSE47RUFNSTtJQUNFLGFBQUE7RUFKTjtFQU9JO0lBQ0Usc0JBQUE7SUFDQSxNQUFBO0VBTE47QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgIC53b3JrZXJzLWNvbnRhaW5lciB7XG4gICAgICBwYWRkaW5nOiAyNHB4O1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0tc3VyZmFjZS1iYWNrZ3JvdW5kKTtcbiAgICAgIG1pbi1oZWlnaHQ6IDEwMHZoO1xuICAgIH1cblxuICAgIC5oZWFkZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBtYXJnaW4tYm90dG9tOiAyNHB4O1xuICAgICAgcGFkZGluZzogMCA0cHg7XG4gICAgfVxuXG4gICAgLmhlYWRlciBoMSB7XG4gICAgICBtYXJnaW46IDA7XG4gICAgICBmb250LXNpemU6IDJyZW07XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6IHZhcigtLXByaW1hcnktdGV4dCk7XG4gICAgfVxuXG4gICAgLyogRW5oYW5jZWQgVGFibGUgQ2FyZCAqL1xuICAgIC5kYXRhLXRhYmxlLWNhcmQge1xuICAgICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gICAgfVxuXG4gICAgLnRhYmxlLWhlYWRlciB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1hY2NlbnQtZW1lcmFsZCkgMCUsIHZhcigtLWFjY2VudC1lbWVyYWxkLWRhcmspIDEwMCUpO1xuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgICBwYWRkaW5nOiAyMHB4IDI0cHggMTZweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLWJvcmRlci1yYWRpdXMpIHZhcigtLWJvcmRlci1yYWRpdXMpIDAgMDtcbiAgICAgIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG4gICAgfVxuXG4gICAgLnRhYmxlLXRpdGxlIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiAxMnB4O1xuICAgICAgZm9udC1zaXplOiAxLjVyZW07XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgbWFyZ2luOiAwO1xuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgICB0ZXh0LXNoYWRvdzogMCAxcHggMnB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgICB9XG5cbiAgICAudGl0bGUtaWNvbiB7XG4gICAgICBmb250LXNpemU6IDI4cHg7XG4gICAgICB3aWR0aDogMjhweDtcbiAgICAgIGhlaWdodDogMjhweDtcbiAgICB9XG5cbiAgICAudGFibGUtc3VidGl0bGUge1xuICAgICAgbWFyZ2luOiA4cHggMCAwIDQwcHg7XG4gICAgICBmb250LXNpemU6IDAuOTVyZW07XG4gICAgICBvcGFjaXR5OiAwLjk7XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICB9XG5cbiAgICAudGFibGUtY29udGFpbmVyIHtcbiAgICAgIG92ZXJmbG93LXg6IGF1dG87XG4gICAgfVxuXG4gICAgLyogRW5oYW5jZWQgVGFibGUgU3R5bGluZyAqL1xuICAgIC5lbmhhbmNlZC10YWJsZSB7XG4gICAgICB3aWR0aDogMTAwJTtcbiAgICAgIGJhY2tncm91bmQ6IHdoaXRlO1xuICAgIH1cblxuICAgIC5oZWFkZXItY2VsbCB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCB2YXIoLS1wcmltYXJ5LWNvbG9yKSAwJSwgdmFyKC0tcHJpbWFyeS1saWdodCkgMTAwJSkgIWltcG9ydGFudDtcbiAgICAgIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCB2YXIoLS1wcmltYXJ5LWRhcmspO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICAgICAgcGFkZGluZzogMTZweCAxMnB4ICFpbXBvcnRhbnQ7XG4gICAgICBwb3NpdGlvbjogc3RpY2t5O1xuICAgICAgdG9wOiAwO1xuICAgICAgei1pbmRleDogMTA7XG4gICAgfVxuXG4gICAgLmhlYWRlci1jb250ZW50IHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiA4cHg7XG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgICB9XG5cbiAgICAuY29sdW1uLWljb24ge1xuICAgICAgZm9udC1zaXplOiAxOHB4O1xuICAgICAgd2lkdGg6IDE4cHg7XG4gICAgICBoZWlnaHQ6IDE4cHg7XG4gICAgICBjb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgLmNvbHVtbi10aXRsZSB7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgZm9udC1zaXplOiAwLjg3NXJlbTtcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjAyNWVtO1xuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG4gICAgfVxuXG4gICAgLmRhdGEtY2VsbCB7XG4gICAgICBwYWRkaW5nOiAxNnB4IDEycHggIWltcG9ydGFudDtcbiAgICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1uZXV0cmFsLTEwMCk7XG4gICAgICB2ZXJ0aWNhbC1hbGlnbjogdG9wO1xuICAgIH1cblxuICAgIC5jZWxsLWNvbnRlbnQge1xuICAgICAgbGluZS1oZWlnaHQ6IDEuNTtcbiAgICB9XG5cbiAgICAucHJpbWFyeS10ZXh0IHtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBjb2xvcjogIzFlMjkzYjtcbiAgICAgIGZvbnQtc2l6ZTogMC45NXJlbTtcbiAgICB9XG5cbiAgICAuY29udGFjdC1saW5rIHtcbiAgICAgIGNvbG9yOiAjM2I4MmY2O1xuICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgICAgdHJhbnNpdGlvbjogY29sb3IgMC4ycztcbiAgICAgIGZvbnQtc2l6ZTogMC44NzVyZW07XG4gICAgfVxuXG4gICAgLmNvbnRhY3QtbGluazpob3ZlciB7XG4gICAgICBjb2xvcjogIzFkNGVkODtcbiAgICAgIHRleHQtZGVjb3JhdGlvbjogdW5kZXJsaW5lO1xuICAgIH1cblxuICAgIC8qIExpbWl0IEJhZGdlIFN0eWxpbmcgKi9cbiAgICAubGltaXQtYmFkZ2Uge1xuICAgICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiA2cHg7XG4gICAgICBwYWRkaW5nOiA4cHggMTZweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMTBiOTgxIDAlLCAjMDU5NjY5IDEwMCUpO1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDE2LCAxODUsIDEyOSwgMC4yKTtcbiAgICB9XG5cbiAgICAubm8tbGltaXQtYmFkZ2Uge1xuICAgICAgZGlzcGxheTogaW5saW5lLWZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiA2cHg7XG4gICAgICBwYWRkaW5nOiA4cHggMTZweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDI0cHg7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjM2NmYxIDAlLCAjNGY0NmU1IDEwMCUpO1xuICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgIGJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDk5LCAxMDIsIDI0MSwgMC4yKTtcbiAgICB9XG5cbiAgICAubGltaXQtaWNvbiwgLm5vLWxpbWl0LWljb24ge1xuICAgICAgZm9udC1zaXplOiAxNnB4O1xuICAgICAgd2lkdGg6IDE2cHg7XG4gICAgICBoZWlnaHQ6IDE2cHg7XG4gICAgfVxuXG4gICAgLmxpbWl0LWFtb3VudCB7XG4gICAgICBmb250LXNpemU6IDFyZW07XG4gICAgICBmb250LXdlaWdodDogNzAwO1xuICAgIH1cblxuICAgIC8qIEJhZGdlIFN0eWxpbmcgKi9cbiAgICAuY29tcGFueS1iYWRnZSwgLmNsYXNzLWJhZGdlIHtcbiAgICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIGdhcDogNnB4O1xuICAgICAgcGFkZGluZzogNnB4IDEycHg7XG4gICAgICBib3JkZXItcmFkaXVzOiAyMHB4O1xuICAgICAgZm9udC1zaXplOiAwLjc1cmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICAgIGJhY2tncm91bmQ6ICNmMWY1Zjk7XG4gICAgICBjb2xvcjogIzQ3NTU2OTtcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XG4gICAgfVxuXG4gICAgLmNvbXBhbnktYmFkZ2Uge1xuICAgICAgYmFja2dyb3VuZDogcmdiYSg1OSwgMTMwLCAyNDYsIDAuMSk7XG4gICAgICBjb2xvcjogIzFkNGVkODtcbiAgICAgIGJvcmRlci1jb2xvcjogcmdiYSg1OSwgMTMwLCAyNDYsIDAuMik7XG4gICAgfVxuXG4gICAgLmNsYXNzLWJhZGdlIHtcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjEpO1xuICAgICAgY29sb3I6ICMwNDc4NTc7XG4gICAgICBib3JkZXItY29sb3I6IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjIpO1xuICAgIH1cblxuICAgIC5iYWRnZS1pY29uIHtcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgIHdpZHRoOiAxNHB4O1xuICAgICAgaGVpZ2h0OiAxNHB4O1xuICAgIH1cblxuICAgIC8qIEFjdGlvbiBCdXR0b25zICovXG4gICAgLmFjdGlvbnMtaGVhZGVyIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIHdpZHRoOiAxMjBweDtcbiAgICB9XG5cbiAgICAuYWN0aW9ucy1jZWxsIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIHdpZHRoOiAxMjBweDtcbiAgICB9XG5cbiAgICAuYWN0aW9uLWJ1dHRvbnMge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgZ2FwOiA0cHg7XG4gICAgfVxuXG4gICAgLmFjdGlvbi1idG4ge1xuICAgICAgd2lkdGg6IDM2cHg7XG4gICAgICBoZWlnaHQ6IDM2cHg7XG4gICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC4ycztcbiAgICB9XG5cbiAgICAuZWRpdC1idG4ge1xuICAgICAgY29sb3I6ICMwNTk2Njk7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDUsIDE1MCwgMTA1LCAwLjEpO1xuICAgIH1cblxuICAgIC5lZGl0LWJ0bjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDUsIDE1MCwgMTA1LCAwLjIpO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xcHgpO1xuICAgIH1cblxuICAgIC5kZWxldGUtYnRuIHtcbiAgICAgIGNvbG9yOiAjZGMyNjI2O1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgyMjAsIDM4LCAzOCwgMC4xKTtcbiAgICB9XG5cbiAgICAuZGVsZXRlLWJ0bjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDIyMCwgMzgsIDM4LCAwLjIpO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xcHgpO1xuICAgIH1cblxuICAgIC8qIFRhYmxlIFJvdyBTdHlsaW5nICovXG4gICAgLnRhYmxlLWhlYWRlci1yb3cge1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0tbmV1dHJhbC01MCk7XG4gICAgfVxuXG4gICAgLnRhYmxlLWRhdGEtcm93IHtcbiAgICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4ycztcbiAgICB9XG5cbiAgICAudGFibGUtZGF0YS1yb3c6aG92ZXIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tbmV1dHJhbC01MCk7XG4gICAgfVxuXG4gICAgLnRhYmxlLWRhdGEtcm93Om50aC1jaGlsZChldmVuKSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmVmZWZlO1xuICAgIH1cblxuICAgIC8qIEZvcm0gQ2FyZCAqL1xuICAgIC5mb3JtLWNhcmQge1xuICAgICAgbWFyZ2luLXRvcDogMjRweDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gICAgICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbiAgICB9XG5cbiAgICAuZm9ybS1yb3cge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGdhcDogMTZweDtcbiAgICAgIG1hcmdpbi1ib3R0b206IDE2cHg7XG4gICAgfVxuXG4gICAgLmZvcm0tcm93IG1hdC1mb3JtLWZpZWxkIHtcbiAgICAgIGZsZXg6IDE7XG4gICAgfVxuXG4gICAgLmZvcm0tYWN0aW9ucyB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZ2FwOiAxMnB4O1xuICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICAgIG1hcmdpbi10b3A6IDI0cHg7XG4gICAgICBwYWRkaW5nLXRvcDogMjBweDtcbiAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1uZXV0cmFsLTIwMCk7XG4gICAgfVxuXG4gICAgLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbiAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgICAgIC53b3JrZXJzLWNvbnRhaW5lciB7XG4gICAgICAgIHBhZGRpbmc6IDE2cHg7XG4gICAgICB9XG5cbiAgICAgIC5oZWFkZXIge1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICAgICAgZ2FwOiAxNnB4O1xuICAgICAgfVxuXG4gICAgICAudGFibGUtdGl0bGUge1xuICAgICAgICBmb250LXNpemU6IDEuMjVyZW07XG4gICAgICB9XG5cbiAgICAgIC50aXRsZS1pY29uIHtcbiAgICAgICAgZm9udC1zaXplOiAyNHB4O1xuICAgICAgICB3aWR0aDogMjRweDtcbiAgICAgICAgaGVpZ2h0OiAyNHB4O1xuICAgICAgfVxuXG4gICAgICAuY29sdW1uLWljb24ge1xuICAgICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgfVxuXG4gICAgICAuZm9ybS1yb3cge1xuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICBnYXA6IDA7XG4gICAgICB9XG4gICAgfVxuICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ }),

/***/ 9399:
/*!**************************************************************!*\
  !*** ./src/app/core/abstractions/configuration.interface.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CONFIGURATION_SERVICE_TOKEN: () => (/* binding */ CONFIGURATION_SERVICE_TOKEN)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);

/**
 * Injection token for IConfigurationService
 */
const CONFIGURATION_SERVICE_TOKEN = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.InjectionToken('ConfigurationService');

/***/ }),

/***/ 4609:
/*!************************************************************!*\
  !*** ./src/app/core/abstractions/http-client.interface.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HTTP_CLIENT_TOKEN: () => (/* binding */ HTTP_CLIENT_TOKEN)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);

/**
 * Injection token for IHttpClient
 */
const HTTP_CLIENT_TOKEN = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.InjectionToken('HttpClient');

/***/ }),

/***/ 4711:
/*!*******************************************************!*\
  !*** ./src/app/core/abstractions/logger.interface.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LOGGER_SERVICE_TOKEN: () => (/* binding */ LOGGER_SERVICE_TOKEN),
/* harmony export */   LogLevel: () => (/* binding */ LogLevel)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);

/**
 * Injection token for ILogger
 */
const LOGGER_SERVICE_TOKEN = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.InjectionToken('LoggerService');
/**
 * Log levels enumeration
 */
var LogLevel;
(function (LogLevel) {
  LogLevel[LogLevel["Debug"] = 0] = "Debug";
  LogLevel[LogLevel["Info"] = 1] = "Info";
  LogLevel[LogLevel["Warn"] = 2] = "Warn";
  LogLevel[LogLevel["Error"] = 3] = "Error";
  LogLevel[LogLevel["None"] = 4] = "None";
})(LogLevel || (LogLevel = {}));

/***/ }),

/***/ 9988:
/*!*************************************************************!*\
  !*** ./src/app/core/abstractions/notification.interface.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NOTIFICATION_SERVICE_TOKEN: () => (/* binding */ NOTIFICATION_SERVICE_TOKEN)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);

/**
 * Injection token for INotificationService
 */
const NOTIFICATION_SERVICE_TOKEN = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.InjectionToken('NotificationService');

/***/ }),

/***/ 9550:
/*!********************************************************!*\
  !*** ./src/app/core/services/configuration.service.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConfigurationService: () => (/* binding */ ConfigurationService)
/* harmony export */ });
/* harmony import */ var _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../abstractions/logger.interface */ 4711);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);



/**
 * Configuration service implementation
 * Provides centralized configuration management
 */
class ConfigurationService {
  constructor(logger) {
    this.logger = logger;
    this.config = new Map();
    this.appConfig = this.loadDefaultConfiguration();
    this.initializeConfiguration();
    this.logger.info('Configuration service initialized with environment:', _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production ? 'production' : 'development');
  }
  /**
   * Gets configuration value by key
   */
  get(key) {
    const value = this.config.get(key);
    if (value === undefined) {
      this.logger.warn(`Configuration key '${key}' not found`);
      return undefined;
    }
    return value;
  }
  /**
   * Gets configuration value with default fallback
   */
  getWithDefault(key, defaultValue) {
    const value = this.config.get(key);
    return value !== undefined ? value : defaultValue;
  }
  /**
   * Sets configuration value
   */
  set(key, value) {
    this.config.set(key, value);
  }
  /**
   * Checks if configuration key exists
   */
  has(key) {
    return this.config.has(key);
  }
  /**
   * Removes configuration key
   */
  remove(key) {
    this.config.delete(key);
  }
  /**
   * Gets the full application configuration
   */
  getAppConfig() {
    return {
      ...this.appConfig
    };
  }
  /**
   * Gets API configuration
   */
  getApiConfig() {
    return this.appConfig.api;
  }
  /**
   * Gets feature flags
   */
  getFeatureFlags() {
    return this.appConfig.features;
  }
  /**
   * Gets UI configuration
   */
  getUiConfig() {
    return this.appConfig.ui;
  }
  /**
   * Loads default configuration from environment and constants
   */
  loadDefaultConfiguration() {
    return {
      api: {
        baseUrl: _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl,
        timeout: 30000,
        retryAttempts: 3,
        retryDelay: 1000,
        endpoints: {
          auth: '/api/auth',
          companies: '/api/companies',
          workers: '/api/workers',
          workerClasses: '/api/workerclasses',
          limits: '/api/limit',
          limitResolution: '/api/limit'
        }
      },
      logging: {
        level: _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production ? 'WARN' : 'DEBUG',
        console: true,
        remote: _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production,
        remoteUrl: _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production ? `${_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl}/api/logs` : undefined
      },
      features: {
        enableAdvancedSearch: true,
        enableRealTimeUpdates: false,
        enableAnalytics: _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production,
        enableDarkMode: true
      },
      ui: {
        theme: 'default',
        language: 'en',
        dateFormat: 'MM/dd/yyyy',
        currencyFormat: 'USD',
        pageSize: 10
      }
    };
  }
  /**
   * Initializes configuration by flattening the config object
   */
  initializeConfiguration() {
    this.flattenObject(this.appConfig, '');
  }
  /**
   * Flattens nested configuration object for easy access
   */
  flattenObject(obj, prefix) {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        const value = obj[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          this.flattenObject(value, fullKey);
        } else {
          this.config.set(fullKey, value);
        }
      }
    }
  }
  static {
    this.ɵfac = function ConfigurationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConfigurationService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LOGGER_SERVICE_TOKEN));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: ConfigurationService,
      factory: ConfigurationService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 4192:
/*!*********************************************************!*\
  !*** ./src/app/core/services/console-logger.service.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConsoleLoggerService: () => (/* binding */ ConsoleLoggerService)
/* harmony export */ });
/* harmony import */ var _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../abstractions/logger.interface */ 4711);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


/**
 * Console logger implementation
 * Implements ILogger interface for dependency injection
 */
class ConsoleLoggerService {
  constructor() {
    // Get log level from environment or default to Info
    this.logLevel = this.getLogLevelFromEnvironment();
  }
  /**
   * Logs debug message
   */
  debug(message, ...args) {
    if (this.shouldLog(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Debug)) {
      const entry = this.createLogEntry(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Debug, message, args);
      console.debug(this.formatMessage(entry), ...args);
    }
  }
  /**
   * Logs info message
   */
  info(message, ...args) {
    if (this.shouldLog(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Info)) {
      const entry = this.createLogEntry(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Info, message, args);
      console.info(this.formatMessage(entry), ...args);
    }
  }
  /**
   * Logs warning message
   */
  warn(message, ...args) {
    if (this.shouldLog(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Warn)) {
      const entry = this.createLogEntry(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Warn, message, args);
      console.warn(this.formatMessage(entry), ...args);
    }
  }
  /**
   * Logs error message
   */
  error(message, error, ...args) {
    if (this.shouldLog(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Error)) {
      const entry = this.createLogEntry(_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Error, message, args, error);
      console.error(this.formatMessage(entry), error, ...args);
    }
  }
  /**
   * Determines if message should be logged based on level
   */
  shouldLog(level) {
    return level >= this.logLevel;
  }
  /**
   * Creates log entry object
   */
  createLogEntry(level, message, data, error) {
    return {
      level,
      message,
      timestamp: new Date(),
      category: this.getCallerInfo(),
      data,
      error
    };
  }
  /**
   * Formats log message for console output
   */
  formatMessage(entry) {
    const timestamp = entry.timestamp.toISOString();
    const level = _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel[entry.level].toUpperCase();
    const category = entry.category ? `[${entry.category}]` : '';
    return `${timestamp} ${level} ${category} ${entry.message}`;
  }
  /**
   * Gets caller information from stack trace
   */
  getCallerInfo() {
    try {
      const stack = new Error().stack;
      if (stack) {
        const lines = stack.split('\n');
        // Skip the first few lines (Error, this method, logger methods)
        const callerLine = lines[4] || lines[3] || '';
        const match = callerLine.match(/at (.+) \(/);
        return match ? match[1] : 'Unknown';
      }
    } catch {
      // Ignore errors in getting caller info
    }
    return 'Unknown';
  }
  /**
   * Gets log level from environment or configuration
   */
  getLogLevelFromEnvironment() {
    // In a real application, this would come from configuration service
    const logLevelString = 'INFO'; // Could be from environment variable
    switch (logLevelString.toUpperCase()) {
      case 'DEBUG':
        return _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Debug;
      case 'INFO':
        return _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Info;
      case 'WARN':
        return _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Warn;
      case 'ERROR':
        return _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Error;
      case 'NONE':
        return _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.None;
      default:
        return _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LogLevel.Info;
    }
  }
  static {
    this.ɵfac = function ConsoleLoggerService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConsoleLoggerService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: ConsoleLoggerService,
      factory: ConsoleLoggerService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 2167:
/*!**********************************************!*\
  !*** ./src/app/core/services/error-types.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppError: () => (/* binding */ AppError),
/* harmony export */   BusinessRuleError: () => (/* binding */ BusinessRuleError),
/* harmony export */   ConfigurationError: () => (/* binding */ ConfigurationError),
/* harmony export */   ConflictError: () => (/* binding */ ConflictError),
/* harmony export */   ForbiddenError: () => (/* binding */ ForbiddenError),
/* harmony export */   NetworkError: () => (/* binding */ NetworkError),
/* harmony export */   NotFoundError: () => (/* binding */ NotFoundError),
/* harmony export */   RateLimitError: () => (/* binding */ RateLimitError),
/* harmony export */   ServerError: () => (/* binding */ ServerError),
/* harmony export */   TimeoutError: () => (/* binding */ TimeoutError),
/* harmony export */   UnauthorizedError: () => (/* binding */ UnauthorizedError),
/* harmony export */   ValidationError: () => (/* binding */ ValidationError)
/* harmony export */ });
/**
 * Application error types
 * Centralized error definitions following error handling best practices
 */
/**
 * Base application error class
 */
class AppError extends Error {
  constructor(message, context) {
    super(message);
    this.context = context;
    this.name = this.constructor.name;
    this.timestamp = new Date();
    this.correlationId = this.generateCorrelationId();
    // Maintain proper stack trace
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, this.constructor);
    } else {
      this.stack = new Error().stack;
    }
  }
  generateCorrelationId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
  /**
   * Converts error to JSON for logging
   */
  toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      statusCode: this.statusCode,
      timestamp: this.timestamp,
      correlationId: this.correlationId,
      context: this.context,
      stack: this.stack
    };
  }
}
/**
 * Validation error class
 */
class ValidationError extends AppError {
  constructor(message, field, value, context) {
    super(message, {
      ...context,
      field,
      value
    });
    this.field = field;
    this.value = value;
    this.code = 'VALIDATION_ERROR';
    this.statusCode = 400;
  }
}
/**
 * Business rule violation error
 */
class BusinessRuleError extends AppError {
  constructor(message, rule, context) {
    super(message, {
      ...context,
      rule
    });
    this.rule = rule;
    this.code = 'BUSINESS_RULE_ERROR';
    this.statusCode = 422;
  }
}
/**
 * Not found error
 */
class NotFoundError extends AppError {
  constructor(resource, identifier, context) {
    const message = identifier ? `${resource} with identifier '${identifier}' not found` : `${resource} not found`;
    super(message, {
      ...context,
      resource,
      identifier
    });
    this.code = 'NOT_FOUND_ERROR';
    this.statusCode = 404;
  }
}
/**
 * Unauthorized error
 */
class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required', context) {
    super(message, context);
    this.code = 'UNAUTHORIZED_ERROR';
    this.statusCode = 401;
  }
}
/**
 * Forbidden error
 */
class ForbiddenError extends AppError {
  constructor(message = 'Access denied', requiredPermission, context) {
    super(message, {
      ...context,
      requiredPermission
    });
    this.requiredPermission = requiredPermission;
    this.code = 'FORBIDDEN_ERROR';
    this.statusCode = 403;
  }
}
/**
 * Network error
 */
class NetworkError extends AppError {
  constructor(message = 'Network connection failed', originalError, context) {
    super(message, {
      ...context,
      originalError: originalError?.message
    });
    this.originalError = originalError;
    this.code = 'NETWORK_ERROR';
    this.statusCode = 0;
  }
}
/**
 * Server error
 */
class ServerError extends AppError {
  constructor(message = 'Internal server error', originalError, context) {
    super(message, {
      ...context,
      originalError: originalError?.message
    });
    this.originalError = originalError;
    this.code = 'SERVER_ERROR';
    this.statusCode = 500;
  }
}
/**
 * Timeout error
 */
class TimeoutError extends AppError {
  constructor(operation, timeout, context) {
    super(`Operation '${operation}' timed out after ${timeout}ms`, {
      ...context,
      operation,
      timeout
    });
    this.code = 'TIMEOUT_ERROR';
    this.statusCode = 408;
  }
}
/**
 * Conflict error
 */
class ConflictError extends AppError {
  constructor(message, conflictingResource, context) {
    super(message, {
      ...context,
      conflictingResource
    });
    this.conflictingResource = conflictingResource;
    this.code = 'CONFLICT_ERROR';
    this.statusCode = 409;
  }
}
/**
 * Rate limit error
 */
class RateLimitError extends AppError {
  constructor(message = 'Rate limit exceeded', retryAfter, context) {
    super(message, {
      ...context,
      retryAfter
    });
    this.retryAfter = retryAfter;
    this.code = 'RATE_LIMIT_ERROR';
    this.statusCode = 429;
  }
}
/**
 * Configuration error
 */
class ConfigurationError extends AppError {
  constructor(configKey, message, context) {
    super(message || `Configuration error for key '${configKey}'`, {
      ...context,
      configKey
    });
    this.code = 'CONFIGURATION_ERROR';
    this.statusCode = 500;
  }
}

/***/ }),

/***/ 2880:
/*!******************************************************!*\
  !*** ./src/app/core/services/http-client.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HttpClientService: () => (/* binding */ HttpClientService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 7919);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 2354);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 1995);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 9475);
/* harmony import */ var _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../abstractions/logger.interface */ 4711);
/* harmony import */ var _abstractions_configuration_interface__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../abstractions/configuration.interface */ 9399);
/* harmony import */ var _error_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./error-types */ 2167);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 7580);








/**
 * Enhanced HTTP client service
 * Implements retry logic, timeout, logging, and error handling
 */
class HttpClientService {
  constructor(http, logger, config) {
    this.http = http;
    this.logger = logger;
    this.config = config;
    this.defaultTimeout = this.config.get('api.timeout') || 30000;
    this.maxRetryAttempts = this.config.get('api.retryAttempts') || 3;
    this.retryDelay = this.config.get('api.retryDelay') || 1000;
  }
  /**
   * Performs GET request
   */
  get(url, options) {
    return this.executeRequest('GET', url, null, options);
  }
  /**
   * Performs POST request
   */
  post(url, body, options) {
    return this.executeRequest('POST', url, body, options);
  }
  /**
   * Performs PUT request
   */
  put(url, body, options) {
    return this.executeRequest('PUT', url, body, options);
  }
  /**
   * Performs PATCH request
   */
  patch(url, body, options) {
    return this.executeRequest('PATCH', url, body, options);
  }
  /**
   * Performs DELETE request
   */
  delete(url, options) {
    return this.executeRequest('DELETE', url, null, options);
  }
  /**
   * Gets paginated data
   */
  getPaginated(url, page = 1, pageSize = 10, options) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpParams().set('page', page.toString()).set('pageSize', pageSize.toString());
    // Merge with existing params if any
    if (options?.params) {
      options.params.keys().forEach(key => {
        const values = options.params.getAll(key);
        if (values) {
          values.forEach(value => {
            params = params.append(key, value);
          });
        }
      });
    }
    const requestOptions = {
      ...options,
      params
    };
    return this.get(url, requestOptions);
  }
  /**
   * Uploads file
   */
  uploadFile(url, file, fieldName = 'file', additionalData) {
    const formData = new FormData();
    formData.append(fieldName, file);
    if (additionalData) {
      Object.keys(additionalData).forEach(key => {
        formData.append(key, additionalData[key]);
      });
    }
    return this.post(url, formData, {
      skipContentTypeHeader: true // Let browser set multipart boundary
    });
  }
  /**
   * Downloads file
   */
  downloadFile(url, filename) {
    return this.http.get(url, {
      responseType: 'blob',
      observe: 'response'
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(response => {
      // If filename not provided, try to extract from headers
      if (!filename) {
        const contentDisposition = response.headers.get('content-disposition');
        if (contentDisposition) {
          const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
          filename = filenameMatch ? filenameMatch[1] : 'download';
        }
      }
      // Create download link
      const blob = response.body;
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'download';
      link.click();
      window.URL.revokeObjectURL(downloadUrl);
      return blob;
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => this.handleError(error, 'GET', url)));
  }
  /**
   * Executes HTTP request with common functionality
   */
  executeRequest(method, url, body, options) {
    const startTime = Date.now();
    const correlationId = this.generateCorrelationId();
    // Build request options
    const requestOptions = this.buildRequestOptions(options, correlationId);
    // Log request
    this.logRequest(method, url, correlationId, body);
    // Execute request
    let request$;
    switch (method) {
      case 'GET':
        request$ = this.http.get(url, requestOptions);
        break;
      case 'POST':
        request$ = this.http.post(url, body, requestOptions);
        break;
      case 'PUT':
        request$ = this.http.put(url, body, requestOptions);
        break;
      case 'PATCH':
        request$ = this.http.patch(url, body, requestOptions);
        break;
      case 'DELETE':
        request$ = this.http.delete(url, requestOptions);
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
    return request$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.timeout)(options?.timeout || this.defaultTimeout), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.retry)({
      count: options?.retryAttempts ?? this.maxRetryAttempts,
      delay: (error, retryCount) => {
        if (this.shouldRetry(error)) {
          const delay = (options?.retryDelay ?? this.retryDelay) * Math.pow(2, retryCount - 1);
          this.logger.warn(`Retrying request (${retryCount}/${this.maxRetryAttempts}) after ${delay}ms`, {
            method,
            url,
            correlationId,
            error: error.message
          });
          return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.timer)(delay);
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.throwError)(() => error);
      }
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(response => this.processResponse(response, options)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => this.handleError(error, method, url, correlationId)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.finalize)(() => {
      const duration = Date.now() - startTime;
      this.logResponse(method, url, correlationId, duration);
    }));
  }
  /**
   * Builds request options
   */
  buildRequestOptions(options, correlationId) {
    let headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpHeaders();
    // Set content type if not explicitly skipped
    if (!options?.skipContentTypeHeader) {
      headers = headers.set('Content-Type', 'application/json');
    }
    // Add correlation ID
    if (correlationId) {
      headers = headers.set('X-Correlation-ID', correlationId);
    }
    // Add custom headers
    if (options?.headers) {
      Object.keys(options.headers).forEach(key => {
        headers = headers.set(key, options.headers[key]);
      });
    }
    return {
      headers,
      params: options?.params,
      responseType: options?.responseType || 'json',
      observe: 'body'
    };
  }
  /**
   * Processes successful response
   */
  processResponse(response, options) {
    // If expecting raw response, return as-is
    if (options?.expectRawResponse) {
      return response;
    }
    // If response is wrapped in ApiResponse format, unwrap it
    if (response && typeof response === 'object' && 'data' in response && 'success' in response) {
      const apiResponse = response;
      if (!apiResponse.success) {
        throw new _error_types__WEBPACK_IMPORTED_MODULE_2__.ValidationError(apiResponse.message || 'API request failed');
      }
      return apiResponse.data;
    }
    return response;
  }
  /**
   * Handles HTTP errors
   */
  handleError(error, method, url, correlationId) {
    this.logError(method, url, error, correlationId);
    if (error.name === 'TimeoutError') {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.throwError)(() => new _error_types__WEBPACK_IMPORTED_MODULE_2__.TimeoutError(`${method} ${url}`, this.defaultTimeout));
    }
    if (error instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpErrorResponse) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.throwError)(() => this.mapHttpError(error));
    }
    if (error.error instanceof ProgressEvent) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.throwError)(() => new _error_types__WEBPACK_IMPORTED_MODULE_2__.NetworkError('Network connection failed'));
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.throwError)(() => new _error_types__WEBPACK_IMPORTED_MODULE_2__.ServerError('Request failed', error));
  }
  /**
   * Maps HTTP error to application error
   */
  mapHttpError(httpError) {
    switch (httpError.status) {
      case 400:
        return new _error_types__WEBPACK_IMPORTED_MODULE_2__.ValidationError(this.extractErrorMessage(httpError));
      case 401:
        return new _error_types__WEBPACK_IMPORTED_MODULE_2__.UnauthorizedError(this.extractErrorMessage(httpError));
      case 403:
        return new _error_types__WEBPACK_IMPORTED_MODULE_2__.ForbiddenError(this.extractErrorMessage(httpError));
      case 404:
        return new _error_types__WEBPACK_IMPORTED_MODULE_2__.NotFoundError('Resource', httpError.url || '');
      case 0:
        return new _error_types__WEBPACK_IMPORTED_MODULE_2__.NetworkError('Network connection failed');
      default:
        return new _error_types__WEBPACK_IMPORTED_MODULE_2__.ServerError(this.extractErrorMessage(httpError) || 'Server error');
    }
  }
  /**
   * Extracts error message from HTTP response
   */
  extractErrorMessage(httpError) {
    if (typeof httpError.error === 'string') {
      return httpError.error;
    }
    if (httpError.error?.message) {
      return httpError.error.message;
    }
    return httpError.message || 'An error occurred';
  }
  /**
   * Determines if request should be retried
   */
  shouldRetry(error) {
    // Don't retry client errors (4xx) except for timeout and rate limit
    if (error instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpErrorResponse) {
      return error.status === 0 ||
      // Network error
      error.status === 408 ||
      // Timeout
      error.status === 429 ||
      // Rate limit
      error.status >= 500; // Server error
    }
    // Retry timeout errors
    return error.name === 'TimeoutError';
  }
  /**
   * Generates correlation ID for request tracking
   */
  generateCorrelationId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
  /**
   * Logs request details
   */
  logRequest(method, url, correlationId, body) {
    this.logger.debug(`HTTP ${method} ${url}`, {
      correlationId,
      method,
      url,
      hasBody: !!body
    });
  }
  /**
   * Logs response details
   */
  logResponse(method, url, correlationId, duration) {
    this.logger.debug(`HTTP ${method} ${url} completed in ${duration}ms`, {
      correlationId,
      method,
      url,
      duration
    });
  }
  /**
   * Logs error details
   */
  logError(method, url, error, correlationId) {
    this.logger.error(`HTTP ${method} ${url} failed`, error, {
      correlationId,
      method,
      url,
      error: error.message,
      status: error.status
    });
  }
  static {
    this.ɵfac = function HttpClientService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || HttpClientService)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵinject"](_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_0__.LOGGER_SERVICE_TOKEN), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵinject"](_abstractions_configuration_interface__WEBPACK_IMPORTED_MODULE_1__.CONFIGURATION_SERVICE_TOKEN));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineInjectable"]({
      token: HttpClientService,
      factory: HttpClientService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 5567:
/*!*******************************************************!*\
  !*** ./src/app/core/services/notification.service.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationService: () => (/* binding */ NotificationService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _abstractions_notification_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../abstractions/notification.interface */ 9988);
/* harmony import */ var _abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../abstractions/logger.interface */ 4711);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);




/**
 * Professional notification service implementation
 * Provides centralized user feedback and notifications
 */
class NotificationService {
  constructor(logger) {
    this.logger = logger;
    this.notifications$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__.BehaviorSubject([]);
    this.config = {
      defaultDuration: 5000,
      maxNotifications: 5,
      position: 'top-right',
      enableSound: false,
      enablePersistence: false
    };
    this.loadPersistedNotifications();
  }
  /**
   * Shows a success notification
   */
  success(title, message, duration) {
    this.show({
      type: 'success',
      title,
      message: message || '',
      duration
    });
  }
  /**
   * Shows an error notification
   */
  error(title, message, duration) {
    this.show({
      type: 'error',
      title,
      message: message || '',
      duration: duration || 0 // Errors don't auto-close by default
    });
  }
  /**
   * Shows a warning notification
   */
  warning(title, message, duration) {
    this.show({
      type: 'warning',
      title,
      message: message || '',
      duration
    });
  }
  /**
   * Shows an info notification
   */
  info(title, message, duration) {
    this.show({
      type: 'info',
      title,
      message: message || '',
      duration
    });
  }
  /**
   * Shows a custom notification
   */
  show(notification) {
    const internalNotification = {
      ...notification,
      id: this.generateId(),
      timestamp: Date.now(),
      duration: notification.duration ?? this.config.defaultDuration,
      autoClose: (notification.duration ?? this.config.defaultDuration) > 0
    };
    this.logger.debug(`Showing ${notification.type} notification`, {
      title: notification.title,
      message: notification.message,
      id: internalNotification.id
    });
    this.addNotification(internalNotification);
    // Auto-close if duration is set
    if (internalNotification.autoClose && internalNotification.duration > 0) {
      setTimeout(() => {
        this.dismiss(internalNotification.id);
      }, internalNotification.duration);
    }
    // Play sound if enabled
    if (this.config.enableSound) {
      this.playNotificationSound(notification.type);
    }
    // Persist if enabled
    if (this.config.enablePersistence) {
      this.persistNotifications();
    }
  }
  /**
   * Clears all notifications
   */
  clear() {
    this.logger.debug('Clearing all notifications');
    this.notifications$.next([]);
    if (this.config.enablePersistence) {
      this.clearPersistedNotifications();
    }
  }
  /**
   * Clears a specific notification
   */
  dismiss(id) {
    const currentNotifications = this.notifications$.value;
    const updatedNotifications = currentNotifications.filter(n => n.id !== id);
    this.logger.debug(`Dismissing notification ${id}`);
    this.notifications$.next(updatedNotifications);
    if (this.config.enablePersistence) {
      this.persistNotifications();
    }
  }
  /**
   * Gets current notifications
   */
  getNotifications() {
    return this.notifications$.value.map(n => ({
      type: n.type,
      title: n.title,
      message: n.message,
      duration: n.duration,
      actions: n.actions,
      data: n.data
    }));
  }
  /**
   * Gets notifications as observable
   */
  getNotifications$() {
    return this.notifications$.asObservable();
  }
  /**
   * Updates notification configuration
   */
  updateConfig(config) {
    this.config = {
      ...this.config,
      ...config
    };
    this.logger.debug('Updated notification configuration', config);
  }
  /**
   * Gets current configuration
   */
  getConfig() {
    return {
      ...this.config
    };
  }
  /**
   * Adds notification to the list
   */
  addNotification(notification) {
    const currentNotifications = this.notifications$.value;
    let updatedNotifications = [...currentNotifications, notification];
    // Limit the number of notifications
    if (updatedNotifications.length > this.config.maxNotifications) {
      updatedNotifications = updatedNotifications.slice(-this.config.maxNotifications);
    }
    this.notifications$.next(updatedNotifications);
  }
  /**
   * Generates unique notification ID
   */
  generateId() {
    return `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  /**
   * Plays notification sound based on type
   */
  playNotificationSound(type) {
    try {
      // Create audio context if available
      if ('AudioContext' in window || 'webkitAudioContext' in window) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        // Different frequencies for different notification types
        const frequencies = {
          success: 800,
          info: 600,
          warning: 400,
          error: 200
        };
        oscillator.frequency.setValueAtTime(frequencies[type], audioContext.currentTime);
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
      }
    } catch (error) {
      this.logger.warn('Failed to play notification sound', error);
    }
  }
  /**
   * Persists notifications to localStorage
   */
  persistNotifications() {
    try {
      const notifications = this.notifications$.value;
      localStorage.setItem('app_notifications', JSON.stringify(notifications));
    } catch (error) {
      this.logger.warn('Failed to persist notifications', error);
    }
  }
  /**
   * Loads persisted notifications from localStorage
   */
  loadPersistedNotifications() {
    if (!this.config.enablePersistence) {
      return;
    }
    try {
      const stored = localStorage.getItem('app_notifications');
      if (stored) {
        const notifications = JSON.parse(stored);
        // Filter out old notifications (older than 24 hours)
        const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
        const validNotifications = notifications.filter(n => n.timestamp > dayAgo);
        this.notifications$.next(validNotifications);
        this.logger.debug(`Loaded ${validNotifications.length} persisted notifications`);
      }
    } catch (error) {
      this.logger.warn('Failed to load persisted notifications', error);
      this.clearPersistedNotifications();
    }
  }
  /**
   * Clears persisted notifications
   */
  clearPersistedNotifications() {
    try {
      localStorage.removeItem('app_notifications');
    } catch (error) {
      this.logger.warn('Failed to clear persisted notifications', error);
    }
  }
  /**
   * Shows error notification from Error object
   */
  showError(error, context) {
    const title = context ? `${context} Failed` : 'Error';
    this.error(title, error.message);
    this.logger.error(title, error, {
      context
    });
  }
  /**
   * Shows loading notification (returns dismiss function)
   */
  showLoading(title, message) {
    const notification = {
      type: 'info',
      title,
      message: message || 'Please wait...',
      duration: 0 // Don't auto-close
    };
    const internalNotification = {
      ...notification,
      id: this.generateId(),
      timestamp: Date.now(),
      autoClose: false
    };
    this.addNotification(internalNotification);
    // Return dismiss function
    return () => this.dismiss(internalNotification.id);
  }
  /**
   * Shows confirmation notification with actions
   */
  showConfirmation(title, message, onConfirm, onCancel) {
    const notification = {
      type: 'warning',
      title,
      message,
      duration: 0,
      // Don't auto-close
      actions: [{
        label: 'Confirm',
        action: () => {
          onConfirm();
          // Notification will be dismissed automatically when action is clicked
        },
        style: 'primary'
      }, {
        label: 'Cancel',
        action: () => {
          if (onCancel) onCancel();
          // Notification will be dismissed automatically when action is clicked
        },
        style: 'secondary'
      }]
    };
    this.show(notification);
  }
  static {
    this.ɵfac = function NotificationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NotificationService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_1__.LOGGER_SERVICE_TOKEN));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: NotificationService,
      factory: NotificationService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 1620:
/*!**************************************!*\
  !*** ./src/app/guards/auth.guard.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthGuard: () => (/* binding */ AuthGuard)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 271);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth.service */ 4796);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);




class AuthGuard {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  canActivate() {
    return this.authService.isLoggedIn$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.map)(isLoggedIn => {
      if (!isLoggedIn) {
        this.router.navigate(['/login']);
        return false;
      }
      return true;
    }));
  }
  static {
    this.ɵfac = function AuthGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AuthGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: AuthGuard,
      factory: AuthGuard.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 9347:
/*!**********************************************************!*\
  !*** ./src/app/infrastructure/services/limit.service.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LimitService: () => (/* binding */ LimitService)
/* harmony export */ });
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _core_abstractions_http_client_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../core/abstractions/http-client.interface */ 4609);
/* harmony import */ var _core_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../core/abstractions/logger.interface */ 4711);
/* harmony import */ var _core_abstractions_configuration_interface__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../core/abstractions/configuration.interface */ 9399);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);





/**
 * Professional limit service
 * Handles billing limit resolution with 3-tier priority system
 */
class LimitService {
  constructor(httpClient, logger, config) {
    this.httpClient = httpClient;
    this.logger = logger;
    this.config = config;
    this.apiUrl = `${this.config.get('api.baseUrl')}/limit`;
    this.logger.info('LimitService initialized');
  }
  /**
   * Gets limit by company ID
   */
  getLimitByCompanyId(id) {
    this.logger.debug(`Getting limit for company ID: ${id}`);
    return this.httpClient.get(`${this.apiUrl}/company/id/${id}`);
  }
  /**
   * Gets limit by company name
   */
  getLimitByCompanyName(name) {
    this.logger.debug(`Getting limit for company name: ${name}`);
    const encodedName = encodeURIComponent(name);
    return this.httpClient.get(`${this.apiUrl}/company/name/${encodedName}`);
  }
  /**
   * Gets effective limit by worker ID
   */
  getEffectiveLimitByWorkerId(id) {
    this.logger.debug(`Getting effective limit for worker ID: ${id}`);
    return this.httpClient.get(`${this.apiUrl}/worker/id/${id}`);
  }
  /**
   * Gets effective limit by worker email
   */
  getEffectiveLimitByWorkerEmail(email) {
    this.logger.debug(`Getting effective limit for worker email: ${email}`);
    const encodedEmail = encodeURIComponent(email);
    return this.httpClient.get(`${this.apiUrl}/worker/email/${encodedEmail}`);
  }
  /**
   * Gets detailed effective limit information
   */
  getEffectiveLimitDetails(workerId) {
    this.logger.debug(`Getting effective limit details for worker ID: ${workerId}`);
    return this.httpClient.get(`${this.apiUrl}/worker/${workerId}/details`);
  }
  /**
   * Validates if a billing amount is within limits
   */
  validateBillingAmount(workerId, amount) {
    this.logger.debug(`Validating billing amount ${amount} for worker ID: ${workerId}`);
    return this.getEffectiveLimitByWorkerId(workerId).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(limitResult => {
      const isValid = amount <= limitResult.billingLimit;
      this.logger.info(`Billing validation result: ${isValid}`, {
        workerId,
        amount,
        limit: limitResult.billingLimit,
        scope: limitResult.scope
      });
      return isValid;
    }));
  }
  /**
   * Gets remaining limit for a worker
   */
  getRemainingLimit(workerId, currentUsage) {
    this.logger.debug(`Getting remaining limit for worker ID: ${workerId}`);
    return this.getEffectiveLimitByWorkerId(workerId).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(limitResult => {
      const remaining = Math.max(0, limitResult.billingLimit - currentUsage);
      this.logger.debug(`Remaining limit calculated: ${remaining}`, {
        workerId,
        limit: limitResult.billingLimit,
        currentUsage,
        remaining
      });
      return remaining;
    }));
  }
  /**
   * Gets all workers exceeding their limits
   */
  getWorkersExceedingLimits() {
    this.logger.debug('Getting workers exceeding their limits');
    return this.httpClient.get(`${this.apiUrl}/workers/exceeding-limits`);
  }
  /**
   * Gets all limits for dashboard statistics
   */
  getAllLimits() {
    this.logger.debug('Getting all limits for dashboard');
    return this.httpClient.get(`${this.apiUrl}/all`);
  }
  /**
   * Gets limit utilization percentage for a worker
   */
  getLimitUtilization(workerId, currentUsage) {
    this.logger.debug(`Getting limit utilization for worker ID: ${workerId}`);
    return this.getEffectiveLimitByWorkerId(workerId).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(limitResult => {
      const utilization = limitResult.billingLimit > 0 ? currentUsage / limitResult.billingLimit * 100 : 0;
      this.logger.debug(`Limit utilization calculated: ${utilization}%`, {
        workerId,
        limit: limitResult.billingLimit,
        currentUsage,
        utilization
      });
      return Math.min(100, Math.max(0, utilization));
    }));
  }
  static {
    this.ɵfac = function LimitService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || LimitService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_core_abstractions_http_client_interface__WEBPACK_IMPORTED_MODULE_0__.HTTP_CLIENT_TOKEN), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_core_abstractions_logger_interface__WEBPACK_IMPORTED_MODULE_1__.LOGGER_SERVICE_TOKEN), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_core_abstractions_configuration_interface__WEBPACK_IMPORTED_MODULE_2__.CONFIGURATION_SERVICE_TOKEN));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: LimitService,
      factory: LimitService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 472:
/*!**************************************************!*\
  !*** ./src/app/interceptors/auth.interceptor.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthInterceptor: () => (/* binding */ AuthInterceptor)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth.service */ 4796);


class AuthInterceptor {
  constructor(authService) {
    this.authService = authService;
  }
  intercept(request, next) {
    const token = this.authService.getToken();
    if (token) {
      // Clone the request and add the authorization header
      const authReq = request.clone({
        headers: request.headers.set('Authorization', `Bearer ${token}`)
      });
      return next.handle(authReq);
    }
    return next.handle(request);
  }
  static {
    this.ɵfac = function AuthInterceptor_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AuthInterceptor)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: AuthInterceptor,
      factory: AuthInterceptor.ɵfac
    });
  }
}

/***/ }),

/***/ 4796:
/*!******************************************!*\
  !*** ./src/app/services/auth.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* binding */ AuthService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 8764);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 6443);




class AuthService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/auth`;
    this.tokenSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(this.getStoredToken());
    this.userSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(this.getStoredUser());
    this.token$ = this.tokenSubject.asObservable();
    this.user$ = this.userSubject.asObservable();
    this.isLoggedIn$ = this.token$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.tap)(token => !!token));
  }
  login(credentials) {
    console.log('Login attempt with:', credentials);
    console.log('API URL:', `${this.apiUrl}/login`);
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.tap)(response => {
      console.log('Login response:', response);
      if (response.token) {
        this.setToken(response.token);
        const user = {
          username: response.username || credentials.username,
          email: response.email,
          roles: response.roles
        };
        this.setUser(user);
      }
    }));
  }
  logout() {
    this.removeToken();
    this.removeUser();
    this.tokenSubject.next(null);
    this.userSubject.next(null);
  }
  getToken() {
    return this.tokenSubject.value;
  }
  getUser() {
    return this.userSubject.value;
  }
  isLoggedIn() {
    const token = this.getToken();
    if (!token) return false;
    // Check if token is expired (optional - depends on your JWT structure)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp * 1000; // Convert to milliseconds
      return Date.now() < exp;
    } catch {
      return false;
    }
  }
  setToken(token) {
    localStorage.setItem('auth_token', token);
    this.tokenSubject.next(token);
  }
  setUser(user) {
    localStorage.setItem('auth_user', JSON.stringify(user));
    this.userSubject.next(user);
  }
  removeToken() {
    localStorage.removeItem('auth_token');
  }
  removeUser() {
    localStorage.removeItem('auth_user');
  }
  getStoredToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }
  getStoredUser() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('auth_user');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }
  static {
    this.ɵfac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AuthService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: AuthService,
      factory: AuthService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 17:
/*!*********************************************!*\
  !*** ./src/app/services/company.service.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompanyService: () => (/* binding */ CompanyService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);



class CompanyService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/companies`;
  }
  getCompanies() {
    return this.http.get(this.apiUrl);
  }
  getCompany(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  createCompany(company) {
    return this.http.post(this.apiUrl, company);
  }
  updateCompany(id, company) {
    return this.http.put(`${this.apiUrl}/${id}`, company);
  }
  deleteCompany(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.ɵfac = function CompanyService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || CompanyService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: CompanyService,
      factory: CompanyService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 8379:
/*!***********************************!*\
  !*** ./src/app/services/index.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* reexport safe */ _auth_service__WEBPACK_IMPORTED_MODULE_4__.AuthService),
/* harmony export */   CompanyService: () => (/* reexport safe */ _company_service__WEBPACK_IMPORTED_MODULE_0__.CompanyService),
/* harmony export */   LimitService: () => (/* reexport safe */ _infrastructure_services_limit_service__WEBPACK_IMPORTED_MODULE_5__.LimitService),
/* harmony export */   SearchService: () => (/* reexport safe */ _search_service__WEBPACK_IMPORTED_MODULE_3__.SearchService),
/* harmony export */   WorkerClassService: () => (/* reexport safe */ _worker_class_service__WEBPACK_IMPORTED_MODULE_2__.WorkerClassService),
/* harmony export */   WorkerService: () => (/* reexport safe */ _worker_service__WEBPACK_IMPORTED_MODULE_1__.WorkerService)
/* harmony export */ });
/* harmony import */ var _company_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./company.service */ 17);
/* harmony import */ var _worker_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./worker.service */ 3464);
/* harmony import */ var _worker_class_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./worker-class.service */ 309);
/* harmony import */ var _search_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./search.service */ 2186);
/* harmony import */ var _auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./auth.service */ 4796);
/* harmony import */ var _infrastructure_services_limit_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../infrastructure/services/limit.service */ 9347);





// Re-export infrastructure services


/***/ }),

/***/ 2186:
/*!********************************************!*\
  !*** ./src/app/services/search.service.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchService: () => (/* binding */ SearchService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 2575);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 1817);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);


class SearchService {
  constructor() {
    this.searchTermSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject('');
    this.filtersSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject([]);
    this.sortSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject({
      field: '',
      direction: 'asc'
    });
    this.searchTerm$ = this.searchTermSubject.asObservable().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.debounceTime)(300), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.distinctUntilChanged)());
    this.filters$ = this.filtersSubject.asObservable();
    this.sort$ = this.sortSubject.asObservable();
  }
  // Set search term
  setSearchTerm(term) {
    this.searchTermSubject.next(term);
  }
  // Get current search term
  getSearchTerm() {
    return this.searchTermSubject.value;
  }
  // Add filter
  addFilter(filter) {
    const currentFilters = this.filtersSubject.value;
    const existingIndex = currentFilters.findIndex(f => f.field === filter.field);
    if (existingIndex >= 0) {
      currentFilters[existingIndex] = filter;
    } else {
      currentFilters.push(filter);
    }
    this.filtersSubject.next([...currentFilters]);
  }
  // Remove filter
  removeFilter(field) {
    const currentFilters = this.filtersSubject.value;
    const filtered = currentFilters.filter(f => f.field !== field);
    this.filtersSubject.next(filtered);
  }
  // Clear all filters
  clearFilters() {
    this.filtersSubject.next([]);
  }
  // Get current filters
  getFilters() {
    return this.filtersSubject.value;
  }
  // Set sort
  setSort(field, direction) {
    this.sortSubject.next({
      field,
      direction
    });
  }
  // Get current sort
  getSort() {
    return this.sortSubject.value;
  }
  // Client-side search and filter function (for when we don't have server-side search)
  performClientSearch(data, searchFields, criteria) {
    let filteredData = [...data];
    // Apply search term
    if (criteria.searchTerm) {
      const searchTerm = criteria.searchTerm.toLowerCase();
      filteredData = filteredData.filter(item => searchFields.some(field => {
        const value = this.getNestedProperty(item, field);
        return value && value.toString().toLowerCase().includes(searchTerm);
      }));
    }
    // Apply filters
    if (criteria.filters) {
      criteria.filters.forEach(filter => {
        filteredData = filteredData.filter(item => this.applyFilter(item, filter));
      });
    }
    // Apply sorting
    if (criteria.sortField) {
      filteredData.sort((a, b) => {
        const aValue = this.getNestedProperty(a, criteria.sortField);
        const bValue = this.getNestedProperty(b, criteria.sortField);
        let comparison = 0;
        if (aValue > bValue) comparison = 1;
        if (aValue < bValue) comparison = -1;
        return criteria.sortDirection === 'desc' ? -comparison : comparison;
      });
    }
    // Apply pagination
    const page = criteria.page || 1;
    const pageSize = criteria.pageSize || 10;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);
    const totalCount = filteredData.length;
    const totalPages = Math.ceil(totalCount / pageSize);
    return {
      data: paginatedData,
      totalCount,
      page,
      pageSize,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    };
  }
  // Helper method to get nested property value
  getNestedProperty(obj, path) {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }
  // Helper method to apply individual filter
  applyFilter(item, filter) {
    const value = this.getNestedProperty(item, filter.field);
    const filterValue = filter.value;
    if (value == null || value == undefined) return false;
    switch (filter.operator) {
      case 'contains':
        return value.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      case 'equals':
        return value.toString().toLowerCase() === filterValue.toString().toLowerCase();
      case 'startsWith':
        return value.toString().toLowerCase().startsWith(filterValue.toString().toLowerCase());
      case 'endsWith':
        return value.toString().toLowerCase().endsWith(filterValue.toString().toLowerCase());
      case 'greaterThan':
        return Number(value) > Number(filterValue);
      case 'lessThan':
        return Number(value) < Number(filterValue);
      case 'greaterThanOrEqual':
        return Number(value) >= Number(filterValue);
      case 'lessThanOrEqual':
        return Number(value) <= Number(filterValue);
      case 'between':
        const numValue = Number(value);
        return numValue >= Number(filterValue) && numValue <= Number(filter.value2);
      default:
        return true;
    }
  }
  // Reset all search criteria
  reset() {
    this.searchTermSubject.next('');
    this.filtersSubject.next([]);
    this.sortSubject.next({
      field: '',
      direction: 'asc'
    });
  }
  // Get search suggestions based on data
  getSearchSuggestions(data, fields, searchTerm) {
    if (!searchTerm || searchTerm.length < 2) return [];
    const suggestions = new Set();
    const term = searchTerm.toLowerCase();
    data.forEach(item => {
      fields.forEach(field => {
        const value = this.getNestedProperty(item, field);
        if (value && value.toString().toLowerCase().includes(term)) {
          suggestions.add(value.toString());
        }
      });
    });
    return Array.from(suggestions).slice(0, 10); // Limit to 10 suggestions
  }
  static {
    this.ɵfac = function SearchService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SearchService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: SearchService,
      factory: SearchService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 309:
/*!**************************************************!*\
  !*** ./src/app/services/worker-class.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkerClassService: () => (/* binding */ WorkerClassService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);



class WorkerClassService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/workerclasses`;
  }
  getWorkerClasses() {
    return this.http.get(this.apiUrl);
  }
  getWorkerClass(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  // Get workers in a specific class
  getWorkersInClass(id) {
    return this.http.get(`${this.apiUrl}/${id}/workers`);
  }
  // Get workers with effective limits for a specific class
  getWorkersWithEffectiveLimits(id) {
    return this.http.get(`${this.apiUrl}/${id}/workers/effective-limits`);
  }
  createWorkerClass(workerClass) {
    return this.http.post(this.apiUrl, workerClass);
  }
  updateWorkerClass(id, workerClass) {
    return this.http.put(`${this.apiUrl}/${id}`, workerClass);
  }
  deleteWorkerClass(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.ɵfac = function WorkerClassService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || WorkerClassService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: WorkerClassService,
      factory: WorkerClassService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 3464:
/*!********************************************!*\
  !*** ./src/app/services/worker.service.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkerService: () => (/* binding */ WorkerService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../environments/environment */ 5312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);



class WorkerService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/workers`;
  }
  getWorkers() {
    return this.http.get(this.apiUrl);
  }
  getWorker(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  // Get workers by company
  getWorkersByCompany(companyId) {
    return this.http.get(`${this.apiUrl}/by-company/${companyId}`);
  }
  // Get worker by email
  getWorkerByEmail(email) {
    return this.http.get(`${this.apiUrl}/by-email/${encodeURIComponent(email)}`);
  }
  createWorker(worker) {
    return this.http.post(this.apiUrl, worker);
  }
  updateWorker(id, worker) {
    return this.http.put(`${this.apiUrl}/${id}`, worker);
  }
  deleteWorker(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static {
    this.ɵfac = function WorkerService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || WorkerService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: WorkerService,
      factory: WorkerService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 5312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment)
/* harmony export */ });
const environment = {
  production: false,
  apiUrl: 'https://localhost:7230'
};

/***/ }),

/***/ 4429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/platform-browser */ 436);
/* harmony import */ var _app_app_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.component */ 92);
/* harmony import */ var _app_app_config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app/app.config */ 289);



(0,_angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__.bootstrapApplication)(_app_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent, _app_app_config__WEBPACK_IMPORTED_MODULE_1__.appConfig).catch(err => console.error(err));

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map