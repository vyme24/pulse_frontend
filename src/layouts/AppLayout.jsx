import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const AppLayout = () => {

    return (
        <div>
            
            <Sidebar/>
          
           <div id="content" className="app-content white bg box-shadow-z2" role="main">
    <div className="app-header hidden-lg-up white lt box-shadow-z1">
      <div className="navbar">
        <a href="index-2.html" className="navbar-brand md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width={32}
            height={32}
          >
            <circle cx={24} cy={24} r={24} fill="rgba(255,255,255,0.2)" />
            <circle
              cx={24}
              cy={24}
              r={22}
              fill="#1c202b"
              className="brand-color"
            />
            <circle cx={24} cy={24} r={10} fill="#ffffff" />
            <circle
              cx={13}
              cy={13}
              r={2}
              fill="#ffffff"
              className="brand-animate"
            />
            <path d="M 14 24 L 24 24 L 14 44 Z" fill="#FFFFFF" />
            <circle cx={24} cy={24} r={3} fill="#000000" />
          </svg>{" "}
          <img src="images/logo.png" alt="." className="hide" />{" "}
          <span className="hidden-folded inline">pulse</span>
        </a>
        <ul className="nav navbar-nav pull-right">
          <li className="nav-item">
            <a data-toggle="modal" data-target="#aside" className="nav-link">
              <i className="material-icons">menu</i>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="app-footer app-player grey bg">
      <div className="playlist" style={{ width: "100%" }} />
    </div>
    <div className="app-body" id="view">
     <Outlet/>
    </div>
  </div>


             <div id="switcher">
    <div className="switcher white" id="sw-theme">
      <a
        href="#"
        data-ui-toggle-class="active"
        data-ui-target="#sw-theme"
        className="white sw-btn"
      >
        <i className="fa fa-gear text-muted" />
      </a>
      <div className="box-header">
        <a
          href="https://themeforest.net/item/pulse-music-audio-radio-template/16798243?ref=flatfull"
          className="btn btn-xs rounded danger pull-right"
        >
          BUY
        </a>{" "}
        <strong>Theme Switcher</strong>
      </div>
      <div className="box-divider" />
      <div className="box-body">
        <p id="settingLayout" className="hidden-md-down">
          <label className="md-check m-y-xs" data-target="folded">
            <input type="checkbox" /> <i className="green" />{" "}
            <span>Folded Aside</span>
          </label>
          <label
            className="m-y-xs pointer"
            data-ui-fullscreen=""
            data-target="fullscreen"
          >
            <span className="fa fa-expand fa-fw m-r-xs" />{" "}
            <span>Fullscreen Mode</span>
          </label>
        </p>
        <p>Colors:</p>
        <p data-target="color">
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="primary" />{" "}
            <i className="primary" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="accent" />{" "}
            <i className="accent" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="warn" />{" "}
            <i className="warn" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="success" />{" "}
            <i className="success" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="info" />{" "}
            <i className="info" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="blue" />{" "}
            <i className="blue" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="warning" />{" "}
            <i className="warning" />
          </label>
          <label className="radio radio-inline m-a-0 ui-check ui-check-color ui-check-md">
            <input type="radio" name="color" defaultValue="danger" />{" "}
            <i className="danger" />
          </label>
        </p>
        <p>Themes:</p>
        <div data-target="bg" className="text-u-c text-center _600 clearfix">
          <label className="p-a col-xs-3 light pointer m-a-0">
            <input type="radio" name="theme" defaultValue="" hidden="" />
            <i className="active-checked fa fa-check" />
          </label>
          <label className="p-a col-xs-3 grey pointer m-a-0">
            <input type="radio" name="theme" defaultValue="grey" hidden="" />{" "}
            <i className="active-checked fa fa-check" />
          </label>
          <label className="p-a col-xs-3 dark pointer m-a-0">
            <input type="radio" name="theme" defaultValue="dark" hidden="" />{" "}
            <i className="active-checked fa fa-check" />
          </label>
          <label className="p-a col-xs-3 black pointer m-a-0">
            <input type="radio" name="theme" defaultValue="black" hidden="" />{" "}
            <i className="active-checked fa fa-check" />
          </label>
        </div>
      </div>
    </div>
  </div>
  <div className="modal white lt fade" id="search-modal" data-backdrop="false">
    <a data-dismiss="modal" className="text-muted text-lg p-x modal-close-btn">
      ×
    </a>
    <div className="row-col">
      <div className="p-a-lg h-v row-cell v-m">
        <div className="row">
          <div className="col-md-8 offset-md-2">
            <form
              action="https://flatfull.com/themes/pulse/search.html"
              className="m-b-md"
            >
              <div className="input-group input-group-lg">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Type keyword"
                  data-ui-toggle-class="hide"
                  data-ui-target="#search-result"
                />{" "}
                <span className="input-group-btn">
                  <button className="btn b-a no-shadow white" type="submit">
                    Search
                  </button>
                </span>
              </div>
            </form>
            <div id="search-result" className="animated fadeIn">
              <p className="m-b-md">
                <strong>23</strong>{" "}
                <span className="text-muted">Results found for:</span>
                <strong>Keyword</strong>
              </p>
              <div className="row">
                <div className="col-sm-6">
                  <div className="row item-list item-list-sm item-list-by m-b">
                    <div className="col-xs-12">
                      <div
                        className="item r"
                        data-id="item-12"
                        data-src="http://api.soundcloud.com/tracks/174495152/stream?client_id=a10d44d431ad52868f1bce6d36f5234c"
                      >
                        <div className="item-media">
                          <a
                            href="track.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/b11.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="track.detail.html">Happy ending</a>
                          </div>
                          <div className="item-author text-sm text-ellipsis">
                            <a href="artist.detail.html" className="text-muted">
                              Postiljonen
                            </a>
                          </div>
                          <div className="item-meta text-sm text-muted" />
                        </div>
                      </div>
                    </div>
                    <div className="col-xs-12">
                      <div
                        className="item r"
                        data-id="item-8"
                        data-src="http://api.soundcloud.com/tracks/236288744/stream?client_id=a10d44d431ad52868f1bce6d36f5234c"
                      >
                        <div className="item-media">
                          <a
                            href="track.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/b7.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="track.detail.html">Simple Place To Be</a>
                          </div>
                          <div className="item-author text-sm text-ellipsis">
                            <a href="artist.detail.html" className="text-muted">
                              RYD
                            </a>
                          </div>
                          <div className="item-meta text-sm text-muted" />
                        </div>
                      </div>
                    </div>
                    <div className="col-xs-12">
                      <div
                        className="item r"
                        data-id="item-7"
                        data-src="http://api.soundcloud.com/tracks/245566366/stream?client_id=a10d44d431ad52868f1bce6d36f5234c"
                      >
                        <div className="item-media">
                          <a
                            href="track.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/b6.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="track.detail.html">Reflection (Deluxe)</a>
                          </div>
                          <div className="item-author text-sm text-ellipsis">
                            <a href="artist.detail.html" className="text-muted">
                              Fifth Harmony
                            </a>
                          </div>
                          <div className="item-meta text-sm text-muted" />
                        </div>
                      </div>
                    </div>
                    <div className="col-xs-12">
                      <div
                        className="item r"
                        data-id="item-5"
                        data-src="http://streaming.radionomy.com/JamendoLounge"
                      >
                        <div className="item-media">
                          <a
                            href="track.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/b4.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="track.detail.html">Live Radio</a>
                          </div>
                          <div className="item-author text-sm text-ellipsis">
                            <a href="artist.detail.html" className="text-muted">
                              Radionomy
                            </a>
                          </div>
                          <div className="item-meta text-sm text-muted" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="row item-list item-list-sm item-list-by m-b">
                    <div className="col-xs-12">
                      <div className="item">
                        <div className="item-media rounded">
                          <a
                            href="artist.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/a5.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="artist.detail.html">Judy Woods</a>
                            <div className="text-sm text-muted">23 songs</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xs-12">
                      <div className="item">
                        <div className="item-media rounded">
                          <a
                            href="artist.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/a4.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="artist.detail.html">Judith Garcia</a>
                            <div className="text-sm text-muted">13 songs</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xs-12">
                      <div className="item">
                        <div className="item-media rounded">
                          <a
                            href="artist.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/a3.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="artist.detail.html">Joe Holmes</a>
                            <div className="text-sm text-muted">24 songs</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xs-12">
                      <div className="item">
                        <div className="item-media rounded">
                          <a
                            href="artist.detail.html"
                            className="item-media-content"
                            style={{ backgroundImage: 'url("images/a8.jpg")' }}
                          />
                        </div>
                        <div className="item-info">
                          <div className="item-title text-ellipsis">
                            <a href="artist.detail.html">Sara King</a>
                            <div className="text-sm text-muted">14 songs</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div id="top-search" className="btn-groups">
              <strong className="text-muted">Top searches:</strong>{" "}
              <a href="#" className="btn btn-xs white">
                Happy
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Music
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Weekend
              </a>
              <a href="#" className="btn btn-xs white">
                Summer
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Holiday
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Blue
              </a>
              <a href="#" className="btn btn-xs white">
                Soul
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Calm
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Nice
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                Home
              </a>{" "}
              <a href="#" className="btn btn-xs white">
                SLeep
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div id="share-modal" className="modal fade animate">
    <div className="modal-dialog">
      <div className="modal-content fade-down">
        <div className="modal-header">
          <h5 className="modal-title">Share</h5>
        </div>
        <div className="modal-body p-lg">
          <div id="share-list" className="m-b">
            <a
              href="#"
              className="btn btn-icon btn-social rounded btn-social-colored indigo"
              title="Facebook"
            >
              <i className="fa fa-facebook" /> <i className="fa fa-facebook" />
            </a>{" "}
            <a
              href="#"
              className="btn btn-icon btn-social rounded btn-social-colored light-blue"
              title="Twitter"
            >
              <i className="fa fa-twitter" /> <i className="fa fa-twitter" />
            </a>{" "}
            <a
              href="#"
              className="btn btn-icon btn-social rounded btn-social-colored red-600"
              title="Google+"
            >
              <i className="fa fa-google-plus" />{" "}
              <i className="fa fa-google-plus" />
            </a>{" "}
            <a
              href="#"
              className="btn btn-icon btn-social rounded btn-social-colored blue-grey-600"
              title="Trumblr"
            >
              <i className="fa fa-tumblr" /> <i className="fa fa-tumblr" />
            </a>{" "}
            <a
              href="#"
              className="btn btn-icon btn-social rounded btn-social-colored red-700"
              title="Pinterst"
            >
              <i className="fa fa-pinterest" />{" "}
              <i className="fa fa-pinterest" />
            </a>
          </div>
          <div>
            <input
              className="form-control"
              defaultValue="http://plamusic.com/slug"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
        </div>
    );
}


export default AppLayout