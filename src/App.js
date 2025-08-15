import './App.css'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Curators from './pages/Curators'
import Curator from './pages/Curator'
import NewCurator from './pages/NewCurator'

import Artists from './pages/Artists/Artists'
import Artist from './pages/Artists/Artist'
import NewArtist from './pages/Artists/NewArtist'

import Tokens from './pages/Tokens/pages/Tokens'
import Token from './pages/Tokens/pages/Token'
import NewToken from './pages/Tokens/pages/NewToken'

import Collections from './pages/Collections/Collections'
import Collection from './pages/Collections/Collection'
import NewCollection from './pages/Collections/NewCollection'
import WithSubnavigation from './components/Header/Header'
import { ChakraProvider } from '@chakra-ui/react'
import { FeaturePress } from './pages/FeaturePress/FeaturePress'
import { FeaturePressForm } from './pages/FeaturePress/FeaturePressForm'
import { FeatureTokens } from './pages/FeatureTokens/FeatureTokens'
import { FeatureTokenForm } from './pages/FeatureTokens/FeatureTokenForm'
import { FeaturedDrops } from './pages/FeaturedDrops/FeaturedDrops'
import { NewFeaturedDrop } from './pages/FeaturedDrops/NewFeaturedDrop'
import { FeaturedDrop } from './pages/FeaturedDrops/FeaturedDrop'
import { Home } from './pages/Home/Home'
import { News } from './pages/News/pages/News'
import { NewsContainer } from './pages/News/NewsContainer'
import { Tags } from './pages/News/pages/Tags'
import { NewsForm } from './pages/News/pages/NewsForm'
import { TagForm } from './pages/News/pages/TagForm'
import { TokenRentList } from './pages/TokenRent/TokenRentList'
import { TokenRentForm } from './pages/TokenRent/TokenRentForm'
import { TokenRentFormEdit } from './pages/TokenRent/TokenRentFormEdit'
import { FutureTokens } from './pages/FutureTokens/FutureTokens'
import { FutureTokenForm } from './pages/FutureTokens/FutureTokenForm'
import { FAQs } from './pages/FAQ/FAQs'
import { FAQForm } from './pages/FAQ/FAQForm'
import { EthereumClient, w3mConnectors, w3mProvider } from '@web3modal/ethereum'
import { Web3Modal } from '@web3modal/react'
import { configureChains, createConfig, WagmiConfig } from 'wagmi'
import { goerli, mainnet } from 'wagmi/chains'
import { Auth } from './components/Auth/Auth'
import { Partners } from './pages/Partners/Partners'
import { PartnersForm } from './pages/Partners/PartnersForm'
import { HeroSlider } from './pages/HeroSlider/HeroSlider'
import { HeroSliderForm } from './pages/HeroSlider/HeroSliderForm'
import { CitySlider } from './pages/CitySlider/CitySlider'
import { CitySliderForm } from './pages/CitySlider/CitySliderForm'
import HomeCurators from './pages/HomeCurators/HomeCurators'
import HomeCuratorsForm from './pages/HomeCurators/HomeCuratorsForm'
import { HomeCollectorsClub } from './pages/HomeCollectorsClub/HomeCollectorsClub'
import { HomeCollectorsClubForm } from './pages/HomeCollectorsClub/HomeCollectorsClubForm'
import { AdvisorsForm } from './pages/About/pages/AdvisorsForm'
import { Advisors } from './pages/About/pages/Advisors'
import { VideoForm } from './pages/About/pages/VideoForm'
import { Video } from './pages/About/pages/Video'
import { AboutContainer } from './pages/About/AboutContainer'

import { CollectorsClubSidebar } from './pages/CollectorsClub/CollectorsClubSidebar'
import { CollectorsClubMainSlider } from './pages/CollectorsClub/CollectorsClubMainSlider'
import { CollectorsClubMainSliderForm } from './pages/CollectorsClub/CollectorsClubMainSliderForm'
import { CollectorsClubCenterSlider } from './pages/CollectorsClub/CollectorsClubCenterSlider'
import { CollectorsClubCenterSliderForm } from './pages/CollectorsClub/CollectorsClubCenterSliderForm'
import { EventsContainer } from './pages/Events/EventsContainer'
import { Events } from './pages/Events/pages/Events'
import { EventsTagsForm } from './pages/Events/pages/EventsTagsForm'
import { EventsTags } from './pages/Events/pages/EventsTags'
import { EventsForm } from './pages/Events/pages/EventsForm'
import { EventsStatuses } from './pages/Events/pages/EventsStatuses'
import { EventsStatusForm } from './pages/Events/pages/EventsStatusForm'
import { Article } from './pages/Article/Article'
import { Event } from './pages/Event/Event'
import { EventPage } from './pages/Event/EventPage'
import { EventContent } from './pages/Event/EventContent'
import { EventTeam } from './pages/Event/EventTeam'
import { EventTeamForm } from './pages/Event/EventTeamForm'
import EventArtworks from './pages/Event/EventArtworks'
import {ArticleForm} from './pages/Article/ArticleForm'
import {CollectorsClubBanner} from './pages/CollectorsClub/CollectorsClubBanner'
import {EventsMembers} from './pages/Events/pages/EventsMembers'
import {EventsMembersForm} from './pages/Events/pages/EventsMembersForm'
import {HelpCenter} from './pages/TextPages/HelpCenter'
import {TextPagesSidebar} from './pages/TextPages/TextPagesSidebar'
import {HelpCenterForm} from './pages/TextPages/HelpCenterForm'
import {TermsOfServices} from './pages/TextPages/TermsOfServices'
import {TermsOfServicesForm} from './pages/TextPages/TermsOfServicesForm'
import {PrivacyPolicy} from './pages/TextPages/PrivacyPolicy'
import {PrivacyPolicyForm} from './pages/TextPages/PrivacyPolicyForm'
import {Disclaimer} from './pages/TextPages/Disclaimer'
import {DisclaimerForm} from './pages/TextPages/DisclaimerForm'
import { TokensContainer } from './pages/Tokens/TokensContainer'
import { Genres } from './pages/Tokens/pages/Genres'
import { GenresForm } from './pages/Tokens/pages/GenresForm'
import { MediaTags } from './pages/Tokens/pages/MediaTags'
import { MediaTagsForm } from './pages/Tokens/pages/MediaTagsForm'
import { Attributes } from './pages/Tokens/pages/Attributes'
import { AttributesForm } from './pages/Tokens/pages/AttributesForm'
import { AttributesValues } from './pages/Tokens/pages/AttributesValues'
import { AttributesValuesForm } from './pages/Tokens/pages/AttributesValuesForm'

const projectId = '0589154c204884a6b2a4bfb1c5fbdb42'
const chains = [goerli, mainnet]

function App() {
    const { publicClient } = configureChains(chains, [w3mProvider({ projectId })])
    const wagmiConfig = createConfig({
        autoConnect: true,
        connectors: w3mConnectors({ projectId, chains }),
        publicClient,
    })
    const ethereumClient = new EthereumClient(wagmiConfig, chains)

    return (
        <>
            <WagmiConfig config={wagmiConfig}>
                <ChakraProvider>
                    <BrowserRouter>
                        <Auth />
                        <WithSubnavigation />
                        <Routes>
                            <Route path="admin" element={<Home />} />
                            <Route
                                path="admin/featurePress"
                                element={
                                    <Home>
                                        <FeaturePress />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/featurePress/create"
                                element={
                                    <Home>
                                        <FeaturePressForm />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/featurePress/edit/:id"
                                element={
                                    <Home>
                                        <FeaturePressForm />
                                    </Home>
                                }
                            />

                            <Route
                                path="admin/partners"
                                element={
                                    <Home>
                                        <Partners />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/partners/create"
                                element={
                                    <Home>
                                        <PartnersForm/>
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/partners/edit/:id"
                                element={
                                    <Home>
                                        <PartnersForm />
                                    </Home>
                                }
                            />

                            <Route
                                path="admin/heroSlider"
                                element={
                                    <Home>
                                        <HeroSlider />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/heroSlider/create"
                                element={
                                    <Home>
                                        <HeroSliderForm />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/heroSlider/edit/:id"
                                element={
                                    <Home>
                                        <HeroSliderForm />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/home-curators"
                                element={
                                    <Home>
                                        <HomeCurators />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/home-collectors-club"
                                element={
                                    <Home>
                                        <HomeCollectorsClub />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/home-collectors-club-form"
                                element={
                                    <Home>
                                        <HomeCollectorsClubForm />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/home-collectors-club-form/edit/:id"
                                element={
                                    <Home>
                                        <HomeCollectorsClubForm />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/curators/edit/:id"
                                element={
                                    <Home>
                                        <HomeCuratorsForm />
                                    </Home>
                                }
                            />

                            <Route
                                path="admin/citySlider"
                                element={
                                    <Home>
                                        <CitySlider />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/citySlider/create"
                                element={
                                    <Home>
                                        <CitySliderForm/>
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/citySlider/edit/:id"
                                element={
                                    <Home>
                                        <CitySliderForm />
                                    </Home>
                                }
                            />

                            <Route
                                path="admin/featureTokens"
                                element={
                                    <Home>
                                        <FeatureTokens />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/featureTokens/create"
                                element={
                                    <Home>
                                        <FeatureTokenForm />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/featureTokens/edit/:id"
                                element={
                                    <Home>
                                        <FeatureTokenForm />
                                    </Home>
                                }
                            />

                            <Route path="admin/futureTokens" element={<FutureTokens />} />
                            <Route path="admin/futureTokens/create" element={<FutureTokenForm />} />
                            <Route path="admin/futureTokens/edit/:id" element={<FutureTokenForm />} />

                            <Route path="admin/curators" element={<Curators />} />
                            <Route path="admin/curator/:curatorId" element={<Curator />} />
                            <Route path="admin/create/curator" element={<NewCurator />} />

                            <Route path="admin/artists" element={<Artists />} />
                            <Route path="admin/artist/:artistId" element={<Artist />} />
                            <Route path="admin/create/artist" element={<NewArtist />} />

                            {/* <Route path="admin/tokens" element={<Tokens/>}/>
                            <Route path="admin/token/:tokenId" element={<Token/>}/>
                            <Route path="admin/create/token" element={<NewToken/>}/> */}
                            {/* =============== */}
                            <Route
                                path="admin/tokens"
                                element={
                                    <TokensContainer>
                                        <Tokens />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/token/:tokenId"
                                element={
                                    <TokensContainer>
                                        <Token />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/create/token"
                                element={
                                    <TokensContainer>
                                        <NewToken />
                                    </TokensContainer>
                                }
                            />
                            {/* genres */}
                            <Route
                                path="admin/tokens-genres"
                                element={
                                    <TokensContainer>
                                        <Genres />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-genres/create"
                                element={
                                    <TokensContainer>
                                        <GenresForm />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-genres/edit/:id"
                                element={
                                    <TokensContainer>
                                        <GenresForm />
                                    </TokensContainer>
                                }
                            />
                            {/* media tags */}
                            <Route
                                path="admin/tokens-media-tags"
                                element={
                                    <TokensContainer>
                                        <MediaTags />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-media-tags/create"
                                element={
                                    <TokensContainer>
                                        <MediaTagsForm />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-media-tags/edit/:id"
                                element={
                                    <TokensContainer>
                                        <MediaTagsForm />
                                    </TokensContainer>
                                }
                            />
                            {/* Attributes */}
                            <Route
                                path="admin/tokens-attributes"
                                element={
                                    <TokensContainer>
                                        <Attributes />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-attributes/create"
                                element={
                                    <TokensContainer>
                                        <AttributesForm />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-attributes/edit/:id"
                                element={
                                    <TokensContainer>
                                        <AttributesForm />
                                    </TokensContainer>
                                }
                            />
                            {/* Attributes types */}
                            <Route
                                path="admin/tokens-attributes/:id/tokens-attributes-values"
                                element={
                                    <TokensContainer>
                                        <AttributesValues />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-attributes/:id/tokens-attributes-values/create"
                                element={
                                    <TokensContainer>
                                        <AttributesValuesForm />
                                    </TokensContainer>
                                }
                            />
                            <Route
                                path="admin/tokens-attributes/:id/tokens-attributes-values/edit/:idEdit"
                                element={
                                    <TokensContainer>
                                        <AttributesValuesForm />
                                    </TokensContainer>
                                }
                            />
                            {/* =============== */}
                            <Route path="admin/collections" element={<Collections />} />
                            <Route path="admin/collection/:collectionId" element={<Collection />} />
                            <Route path="admin/create/collection" element={<NewCollection />} />

                            <Route
                                path="admin/featuredDrops"
                                element={
                                    <Home>
                                        <FeaturedDrops />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/featuredDrops/create"
                                element={
                                    <Home>
                                        <NewFeaturedDrop />
                                    </Home>
                                }
                            />
                            <Route
                                path="admin/featuredDrops/edit/:id"
                                element={
                                    <Home>
                                        <FeaturedDrop />
                                    </Home>
                                }
                            />

                            <Route
                                path="admin/news"
                                element={
                                    <NewsContainer>
                                        <News />
                                    </NewsContainer>
                                }
                            />
                            <Route
                                path="admin/news/create"
                                element={
                                    <NewsContainer>
                                        <NewsForm />
                                    </NewsContainer>
                                }
                            />
                            <Route
                                path="admin/news/edit/:id"
                                element={
                                    <NewsContainer>
                                        <NewsForm />
                                    </NewsContainer>
                                }
                            />

                            <Route
                                path="admin/tags"
                                element={
                                    <NewsContainer>
                                        <Tags />
                                    </NewsContainer>
                                }
                            />
                            <Route
                                path="admin/tags/create"
                                element={
                                    <NewsContainer>
                                        <TagForm />
                                    </NewsContainer>
                                }
                            />
                            <Route
                                path="admin/tags/edit/:id"
                                element={
                                    <NewsContainer>
                                        <TagForm />
                                    </NewsContainer>
                                }
                            />

                            {/* =====Events===== */}
                            <Route
                                path="admin/events"
                                element={
                                    <EventsContainer>
                                        <Events />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/events/create"
                                element={
                                    <EventsContainer>
                                        <EventsForm />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/events/edit/:id"
                                element={
                                    <EventsContainer>
                                        <EventsForm />
                                    </EventsContainer>
                                }
                            />
                            {/* =====EventsMembers===== */}
                            <Route
                                path="admin/event/:id/members"
                                element={
                                    <EventsContainer>
                                        <EventsMembers />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/event/:id/members/create"
                                element={
                                    <EventsContainer>
                                        <EventsMembersForm />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/event/:id/members/edit/:idEdit"
                                element={
                                    <EventsContainer>
                                        <EventsMembersForm />
                                    </EventsContainer>
                                }
                            />
                            {/* =====Events Tags===== */}
                            <Route
                                path="admin/events/tags"
                                element={
                                    <EventsContainer>
                                        <EventsTags />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/events/tags/create"
                                element={
                                    <EventsContainer>
                                        <EventsTagsForm />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/events/tags/edit/:id"
                                element={
                                    <EventsContainer>
                                        <EventsTagsForm />
                                    </EventsContainer>
                                }
                            />
                            {/* =====Events Status===== */}
                            <Route
                                path="admin/events/statuses"
                                element={
                                    <EventsContainer>
                                        <EventsStatuses />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/events/status/create"
                                element={
                                    <EventsContainer>
                                        <EventsStatusForm />
                                    </EventsContainer>
                                }
                            />
                            <Route
                                path="admin/events/status/edit/:id"
                                element={
                                    <EventsContainer>
                                        <EventsStatusForm />
                                    </EventsContainer>
                                }
                            />

                            <Route path={'admin/tokenRent'} element={<TokenRentList />} />
                            <Route path={'admin/tokenRent/create'} element={<TokenRentForm />} />
                            <Route path={'admin/tokenRent/edit/:id'} element={<TokenRentFormEdit />} />

                            <Route path={'admin/faq'} element={<FAQs />} />
                            <Route path={'admin/faq/create'} element={<FAQForm />} />
                            <Route path={'admin/faq/edit/:id'} element={<FAQForm />} />
                            {/* About-Video */}
                            <Route
                                path={'admin/about/video'}
                                element={
                                    <AboutContainer>
                                        <Video />
                                    </AboutContainer>
                                }
                            />
                            <Route
                                path={'admin/about/video/create'}
                                element={
                                    <AboutContainer>
                                        <VideoForm />
                                    </AboutContainer>
                                }
                            />
                            <Route
                                path={'admin/about/video/edit/:id'}
                                element={
                                    <AboutContainer>
                                        <VideoForm />
                                    </AboutContainer>
                                }
                            />

                            {/* About-Advisors */}
                            <Route
                                path={'admin/about/advisors'}
                                element={
                                    <AboutContainer>
                                        <Advisors />
                                    </AboutContainer>
                                }
                            />
                            <Route
                                path={'admin/about/advisors/create'}
                                element={
                                    <AboutContainer>
                                        <AdvisorsForm />
                                    </AboutContainer>
                                }
                            />
                            <Route
                                path={'admin/about/advisors/edit/:id'}
                                element={
                                    <AboutContainer>
                                        <AdvisorsForm />
                                    </AboutContainer>
                                }
                            />
                            <Route
                                path={'admin/collectors-club'}
                                element={<CollectorsClubSidebar></CollectorsClubSidebar>}
                            />
                            <Route
                                path={'admin/collectors-club/banner'}
                                element={
                                    <CollectorsClubSidebar>
                                        <CollectorsClubBanner />
                                    </CollectorsClubSidebar>
                                }
                            />
                            <Route
                                path={'admin/collectors-club/main-slider'}
                                element={
                                    <CollectorsClubSidebar>
                                        <CollectorsClubMainSlider />
                                    </CollectorsClubSidebar>
                                }
                            />
                            <Route
                                path={'admin/collectors-club/main-slider/form'}
                                element={
                                    <CollectorsClubSidebar>
                                        <CollectorsClubMainSliderForm />
                                    </CollectorsClubSidebar>
                                }
                            />
                            <Route
                                path={'admin/collectors-club/main-slider/edit/:id'}
                                element={
                                    <CollectorsClubSidebar>
                                        <CollectorsClubMainSliderForm />
                                    </CollectorsClubSidebar>
                                }
                            />
                            <Route
                                path={'/admin/collectors-club/center-slider'}
                                element={
                                    <CollectorsClubSidebar>
                                        <CollectorsClubCenterSlider />
                                    </CollectorsClubSidebar>
                                }
                            />
                            <Route
                                path={'admin/collectors-club/center-slider/edit/:id'}
                                element={
                                    <CollectorsClubSidebar>
                                        <CollectorsClubCenterSliderForm />
                                    </CollectorsClubSidebar>
                                }
                            />
                            <Route path={'admin/article'} element={<Article />} />
                            <Route path={'admin/article/edit/:id'} element={<ArticleForm />} />
                            <Route path={'admin/event'} element={<Event></Event>} />
                            <Route
                                path={'admin/eventPage'}
                                element={
                                    <Event>
                                        <EventPage />
                                    </Event>
                                }
                            />
                            <Route
                                path={'admin/eventContent'}
                                element={
                                    <Event>
                                        <EventContent />
                                    </Event>
                                }
                            />
                            <Route
                                path={'admin/eventTeam'}
                                element={
                                    <Event>
                                        <EventTeam />
                                    </Event>
                                }
                            />
                            <Route
                                path={'admin/eventTeamForm'}
                                element={
                                    <Event>
                                        <EventTeamForm />
                                    </Event>
                                }
                            />
                            <Route
                                path={'admin/eventArtworks'}
                                element={
                                    <Event>
                                        <EventArtworks />
                                    </Event>
                                }
                            />
                            <Route path={'admin/text-pages'} element={<TextPagesSidebar></TextPagesSidebar>} />
                            <Route
                                path={'admin/text-pages/help-center'}
                                element={
                                    <TextPagesSidebar>
                                        <HelpCenter />
                                    </TextPagesSidebar>
                                }
                            />
                            <Route
                                path={'admin/help-center/edit/:id'}
                                element={
                                    <TextPagesSidebar>
                                        <HelpCenterForm />
                                    </TextPagesSidebar>
                                }
                            />
                            {/* terms-of-services */}
                            <Route
                                path={'admin/text-pages/terms-of-services'}
                                element={
                                    <TextPagesSidebar>
                                        <TermsOfServices />
                                    </TextPagesSidebar>
                                }
                            />
                            <Route
                                path={'admin/terms-of-services/edit/:id'}
                                element={
                                    <TextPagesSidebar>
                                        <TermsOfServicesForm />
                                    </TextPagesSidebar>
                                }
                            />
                            {/* privacy-policy */}
                            <Route
                                path={'admin/text-pages/privacy-policy'}
                                element={
                                    <TextPagesSidebar>
                                        <PrivacyPolicy />
                                    </TextPagesSidebar>
                                }
                            />
                            <Route
                                path={'admin/privacy-policy/edit/:id'}
                                element={
                                    <TextPagesSidebar>
                                        <PrivacyPolicyForm />
                                    </TextPagesSidebar>
                                }
                            />
                            {/* disclaimer */}
                            <Route
                                path={'admin/text-pages/disclaimer'}
                                element={
                                    <TextPagesSidebar>
                                        <Disclaimer />
                                    </TextPagesSidebar>
                                }
                            />
                            <Route
                                path={'admin/disclaimer/edit/:id'}
                                element={
                                    <TextPagesSidebar>
                                        <DisclaimerForm />
                                    </TextPagesSidebar>
                                }
                            />
                            {/* cookies-policy */}
                            <Route
                                path={'admin/text-pages/cookies-policy'}
                                element={
                                    <TextPagesSidebar>
                                        <Disclaimer />
                                    </TextPagesSidebar>
                                }
                            />
                            <Route
                                path={'admin/cookies-policy/edit/:id'}
                                element={
                                    <TextPagesSidebar>
                                        <DisclaimerForm />
                                    </TextPagesSidebar>
                                }
                            />
                        </Routes>
                    </BrowserRouter>
                </ChakraProvider>
            </WagmiConfig>

            <Web3Modal projectId={projectId} ethereumClient={ethereumClient} />
        </>
    )
}

export default App
