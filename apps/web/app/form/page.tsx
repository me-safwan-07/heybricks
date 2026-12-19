'use client';

import { getTimePeriod } from "@/lib/utils/date"
import { useTranslation } from "react-i18next"
import { user } from "../contants"

import IconWavingHand from '@/images/waving-hand.webp'
import Overview from "@/modules/form/components/Overview";

export default function Page() {
    const { t } = useTranslation()
     
    return (
        <>
            <h1 className="flex items-center gap-2 text-2xl/8 font-semibold sm:text-xl/8">
                <img className="-mt-2 h-9 w-9 sm:h-8 sm:w-8" src={IconWavingHand} alt="" />
                {t(`dashboard.${getTimePeriod()}`, { name: user.name })}
            </h1>

            {/* Overview */}
            <section className="mt-8">
                <div className="flex items-end justify-between">
                    <h2 className="text-base/6 font-semibold">{t('dashboard.overview')}</h2>
                </div>
                <Overview />
            </section>

            {/* <section className="mt-14">
                <h2 className="text-base/6 font-semibold">{t('dashboard.recentForms')}</h2>
                <RecentForms />
            </section> */}
        </>
    )
}